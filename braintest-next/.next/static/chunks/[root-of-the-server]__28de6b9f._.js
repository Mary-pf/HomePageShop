(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push([typeof document === "object" ? document.currentScript : undefined, {

"[turbopack]/browser/dev/hmr-client/hmr-client.ts [client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
/// <reference path="../../../shared/runtime-types.d.ts" />
/// <reference path="../../runtime/base/dev-globals.d.ts" />
/// <reference path="../../runtime/base/dev-protocol.d.ts" />
/// <reference path="../../runtime/base/dev-extensions.ts" />
__turbopack_context__.s({
    "connect": (()=>connect),
    "setHooks": (()=>setHooks),
    "subscribeToUpdate": (()=>subscribeToUpdate)
});
function connect({ addMessageListener, sendMessage, onUpdateError = console.error }) {
    addMessageListener((msg)=>{
        switch(msg.type){
            case "turbopack-connected":
                handleSocketConnected(sendMessage);
                break;
            default:
                try {
                    if (Array.isArray(msg.data)) {
                        for(let i = 0; i < msg.data.length; i++){
                            handleSocketMessage(msg.data[i]);
                        }
                    } else {
                        handleSocketMessage(msg.data);
                    }
                    applyAggregatedUpdates();
                } catch (e) {
                    console.warn("[Fast Refresh] performing full reload\n\n" + "Fast Refresh will perform a full reload when you edit a file that's imported by modules outside of the React rendering tree.\n" + "You might have a file which exports a React component but also exports a value that is imported by a non-React component file.\n" + "Consider migrating the non-React component export to a separate file and importing it into both files.\n\n" + "It is also possible the parent component of the component you edited is a class component, which disables Fast Refresh.\n" + "Fast Refresh requires at least one parent function component in your React tree.");
                    onUpdateError(e);
                    location.reload();
                }
                break;
        }
    });
    const queued = globalThis.TURBOPACK_CHUNK_UPDATE_LISTENERS;
    if (queued != null && !Array.isArray(queued)) {
        throw new Error("A separate HMR handler was already registered");
    }
    globalThis.TURBOPACK_CHUNK_UPDATE_LISTENERS = {
        push: ([chunkPath, callback])=>{
            subscribeToChunkUpdate(chunkPath, sendMessage, callback);
        }
    };
    if (Array.isArray(queued)) {
        for (const [chunkPath, callback] of queued){
            subscribeToChunkUpdate(chunkPath, sendMessage, callback);
        }
    }
}
const updateCallbackSets = new Map();
function sendJSON(sendMessage, message) {
    sendMessage(JSON.stringify(message));
}
function resourceKey(resource) {
    return JSON.stringify({
        path: resource.path,
        headers: resource.headers || null
    });
}
function subscribeToUpdates(sendMessage, resource) {
    sendJSON(sendMessage, {
        type: "turbopack-subscribe",
        ...resource
    });
    return ()=>{
        sendJSON(sendMessage, {
            type: "turbopack-unsubscribe",
            ...resource
        });
    };
}
function handleSocketConnected(sendMessage) {
    for (const key of updateCallbackSets.keys()){
        subscribeToUpdates(sendMessage, JSON.parse(key));
    }
}
// we aggregate all pending updates until the issues are resolved
const chunkListsWithPendingUpdates = new Map();
function aggregateUpdates(msg) {
    const key = resourceKey(msg.resource);
    let aggregated = chunkListsWithPendingUpdates.get(key);
    if (aggregated) {
        aggregated.instruction = mergeChunkListUpdates(aggregated.instruction, msg.instruction);
    } else {
        chunkListsWithPendingUpdates.set(key, msg);
    }
}
function applyAggregatedUpdates() {
    if (chunkListsWithPendingUpdates.size === 0) return;
    hooks.beforeRefresh();
    for (const msg of chunkListsWithPendingUpdates.values()){
        triggerUpdate(msg);
    }
    chunkListsWithPendingUpdates.clear();
    finalizeUpdate();
}
function mergeChunkListUpdates(updateA, updateB) {
    let chunks;
    if (updateA.chunks != null) {
        if (updateB.chunks == null) {
            chunks = updateA.chunks;
        } else {
            chunks = mergeChunkListChunks(updateA.chunks, updateB.chunks);
        }
    } else if (updateB.chunks != null) {
        chunks = updateB.chunks;
    }
    let merged;
    if (updateA.merged != null) {
        if (updateB.merged == null) {
            merged = updateA.merged;
        } else {
            // Since `merged` is an array of updates, we need to merge them all into
            // one, consistent update.
            // Since there can only be `EcmascriptMergeUpdates` in the array, there is
            // no need to key on the `type` field.
            let update = updateA.merged[0];
            for(let i = 1; i < updateA.merged.length; i++){
                update = mergeChunkListEcmascriptMergedUpdates(update, updateA.merged[i]);
            }
            for(let i = 0; i < updateB.merged.length; i++){
                update = mergeChunkListEcmascriptMergedUpdates(update, updateB.merged[i]);
            }
            merged = [
                update
            ];
        }
    } else if (updateB.merged != null) {
        merged = updateB.merged;
    }
    return {
        type: "ChunkListUpdate",
        chunks,
        merged
    };
}
function mergeChunkListChunks(chunksA, chunksB) {
    const chunks = {};
    for (const [chunkPath, chunkUpdateA] of Object.entries(chunksA)){
        const chunkUpdateB = chunksB[chunkPath];
        if (chunkUpdateB != null) {
            const mergedUpdate = mergeChunkUpdates(chunkUpdateA, chunkUpdateB);
            if (mergedUpdate != null) {
                chunks[chunkPath] = mergedUpdate;
            }
        } else {
            chunks[chunkPath] = chunkUpdateA;
        }
    }
    for (const [chunkPath, chunkUpdateB] of Object.entries(chunksB)){
        if (chunks[chunkPath] == null) {
            chunks[chunkPath] = chunkUpdateB;
        }
    }
    return chunks;
}
function mergeChunkUpdates(updateA, updateB) {
    if (updateA.type === "added" && updateB.type === "deleted" || updateA.type === "deleted" && updateB.type === "added") {
        return undefined;
    }
    if (updateA.type === "partial") {
        invariant(updateA.instruction, "Partial updates are unsupported");
    }
    if (updateB.type === "partial") {
        invariant(updateB.instruction, "Partial updates are unsupported");
    }
    return undefined;
}
function mergeChunkListEcmascriptMergedUpdates(mergedA, mergedB) {
    const entries = mergeEcmascriptChunkEntries(mergedA.entries, mergedB.entries);
    const chunks = mergeEcmascriptChunksUpdates(mergedA.chunks, mergedB.chunks);
    return {
        type: "EcmascriptMergedUpdate",
        entries,
        chunks
    };
}
function mergeEcmascriptChunkEntries(entriesA, entriesB) {
    return {
        ...entriesA,
        ...entriesB
    };
}
function mergeEcmascriptChunksUpdates(chunksA, chunksB) {
    if (chunksA == null) {
        return chunksB;
    }
    if (chunksB == null) {
        return chunksA;
    }
    const chunks = {};
    for (const [chunkPath, chunkUpdateA] of Object.entries(chunksA)){
        const chunkUpdateB = chunksB[chunkPath];
        if (chunkUpdateB != null) {
            const mergedUpdate = mergeEcmascriptChunkUpdates(chunkUpdateA, chunkUpdateB);
            if (mergedUpdate != null) {
                chunks[chunkPath] = mergedUpdate;
            }
        } else {
            chunks[chunkPath] = chunkUpdateA;
        }
    }
    for (const [chunkPath, chunkUpdateB] of Object.entries(chunksB)){
        if (chunks[chunkPath] == null) {
            chunks[chunkPath] = chunkUpdateB;
        }
    }
    if (Object.keys(chunks).length === 0) {
        return undefined;
    }
    return chunks;
}
function mergeEcmascriptChunkUpdates(updateA, updateB) {
    if (updateA.type === "added" && updateB.type === "deleted") {
        // These two completely cancel each other out.
        return undefined;
    }
    if (updateA.type === "deleted" && updateB.type === "added") {
        const added = [];
        const deleted = [];
        const deletedModules = new Set(updateA.modules ?? []);
        const addedModules = new Set(updateB.modules ?? []);
        for (const moduleId of addedModules){
            if (!deletedModules.has(moduleId)) {
                added.push(moduleId);
            }
        }
        for (const moduleId of deletedModules){
            if (!addedModules.has(moduleId)) {
                deleted.push(moduleId);
            }
        }
        if (added.length === 0 && deleted.length === 0) {
            return undefined;
        }
        return {
            type: "partial",
            added,
            deleted
        };
    }
    if (updateA.type === "partial" && updateB.type === "partial") {
        const added = new Set([
            ...updateA.added ?? [],
            ...updateB.added ?? []
        ]);
        const deleted = new Set([
            ...updateA.deleted ?? [],
            ...updateB.deleted ?? []
        ]);
        if (updateB.added != null) {
            for (const moduleId of updateB.added){
                deleted.delete(moduleId);
            }
        }
        if (updateB.deleted != null) {
            for (const moduleId of updateB.deleted){
                added.delete(moduleId);
            }
        }
        return {
            type: "partial",
            added: [
                ...added
            ],
            deleted: [
                ...deleted
            ]
        };
    }
    if (updateA.type === "added" && updateB.type === "partial") {
        const modules = new Set([
            ...updateA.modules ?? [],
            ...updateB.added ?? []
        ]);
        for (const moduleId of updateB.deleted ?? []){
            modules.delete(moduleId);
        }
        return {
            type: "added",
            modules: [
                ...modules
            ]
        };
    }
    if (updateA.type === "partial" && updateB.type === "deleted") {
        // We could eagerly return `updateB` here, but this would potentially be
        // incorrect if `updateA` has added modules.
        const modules = new Set(updateB.modules ?? []);
        if (updateA.added != null) {
            for (const moduleId of updateA.added){
                modules.delete(moduleId);
            }
        }
        return {
            type: "deleted",
            modules: [
                ...modules
            ]
        };
    }
    // Any other update combination is invalid.
    return undefined;
}
function invariant(_, message) {
    throw new Error(`Invariant: ${message}`);
}
const CRITICAL = [
    "bug",
    "error",
    "fatal"
];
function compareByList(list, a, b) {
    const aI = list.indexOf(a) + 1 || list.length;
    const bI = list.indexOf(b) + 1 || list.length;
    return aI - bI;
}
const chunksWithIssues = new Map();
function emitIssues() {
    const issues = [];
    const deduplicationSet = new Set();
    for (const [_, chunkIssues] of chunksWithIssues){
        for (const chunkIssue of chunkIssues){
            if (deduplicationSet.has(chunkIssue.formatted)) continue;
            issues.push(chunkIssue);
            deduplicationSet.add(chunkIssue.formatted);
        }
    }
    sortIssues(issues);
    hooks.issues(issues);
}
function handleIssues(msg) {
    const key = resourceKey(msg.resource);
    let hasCriticalIssues = false;
    for (const issue of msg.issues){
        if (CRITICAL.includes(issue.severity)) {
            hasCriticalIssues = true;
        }
    }
    if (msg.issues.length > 0) {
        chunksWithIssues.set(key, msg.issues);
    } else if (chunksWithIssues.has(key)) {
        chunksWithIssues.delete(key);
    }
    emitIssues();
    return hasCriticalIssues;
}
const SEVERITY_ORDER = [
    "bug",
    "fatal",
    "error",
    "warning",
    "info",
    "log"
];
const CATEGORY_ORDER = [
    "parse",
    "resolve",
    "code generation",
    "rendering",
    "typescript",
    "other"
];
function sortIssues(issues) {
    issues.sort((a, b)=>{
        const first = compareByList(SEVERITY_ORDER, a.severity, b.severity);
        if (first !== 0) return first;
        return compareByList(CATEGORY_ORDER, a.category, b.category);
    });
}
const hooks = {
    beforeRefresh: ()=>{},
    refresh: ()=>{},
    buildOk: ()=>{},
    issues: (_issues)=>{}
};
function setHooks(newHooks) {
    Object.assign(hooks, newHooks);
}
function handleSocketMessage(msg) {
    sortIssues(msg.issues);
    handleIssues(msg);
    switch(msg.type){
        case "issues":
            break;
        case "partial":
            // aggregate updates
            aggregateUpdates(msg);
            break;
        default:
            // run single update
            const runHooks = chunkListsWithPendingUpdates.size === 0;
            if (runHooks) hooks.beforeRefresh();
            triggerUpdate(msg);
            if (runHooks) finalizeUpdate();
            break;
    }
}
function finalizeUpdate() {
    hooks.refresh();
    hooks.buildOk();
    // This is used by the Next.js integration test suite to notify it when HMR
    // updates have been completed.
    // TODO: Only run this in test environments (gate by `process.env.__NEXT_TEST_MODE`)
    if (globalThis.__NEXT_HMR_CB) {
        globalThis.__NEXT_HMR_CB();
        globalThis.__NEXT_HMR_CB = null;
    }
}
function subscribeToChunkUpdate(chunkListPath, sendMessage, callback) {
    return subscribeToUpdate({
        path: chunkListPath
    }, sendMessage, callback);
}
function subscribeToUpdate(resource, sendMessage, callback) {
    const key = resourceKey(resource);
    let callbackSet;
    const existingCallbackSet = updateCallbackSets.get(key);
    if (!existingCallbackSet) {
        callbackSet = {
            callbacks: new Set([
                callback
            ]),
            unsubscribe: subscribeToUpdates(sendMessage, resource)
        };
        updateCallbackSets.set(key, callbackSet);
    } else {
        existingCallbackSet.callbacks.add(callback);
        callbackSet = existingCallbackSet;
    }
    return ()=>{
        callbackSet.callbacks.delete(callback);
        if (callbackSet.callbacks.size === 0) {
            callbackSet.unsubscribe();
            updateCallbackSets.delete(key);
        }
    };
}
function triggerUpdate(msg) {
    const key = resourceKey(msg.resource);
    const callbackSet = updateCallbackSets.get(key);
    if (!callbackSet) {
        return;
    }
    for (const callback of callbackSet.callbacks){
        callback(msg);
    }
    if (msg.type === "notFound") {
        // This indicates that the resource which we subscribed to either does not exist or
        // has been deleted. In either case, we should clear all update callbacks, so if a
        // new subscription is created for the same resource, it will send a new "subscribe"
        // message to the server.
        // No need to send an "unsubscribe" message to the server, it will have already
        // dropped the update stream before sending the "notFound" message.
        updateCallbackSets.delete(key);
    }
}
}}),
"[project]/src/context/CartContext.js [client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "CartProvider": (()=>CartProvider),
    "useCart": (()=>useCart)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
const CartContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["createContext"])({
    cartItems: [],
    addToCart: ()=>{},
    removeFromCart: ()=>{},
    updateQuantity: ()=>{},
    clearCart: ()=>{},
    totalPrice: 0
});
const useCart = ()=>{
    _s();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useContext"])(CartContext);
};
_s(useCart, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
const CartProvider = ({ children })=>{
    _s1();
    const [cartItems, setCartItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const addToCart = (exam)=>{
        setCartItems((prev)=>{
            const existing = prev.find((item)=>item.id === exam.id);
            if (existing) {
                return prev.map((item)=>item.id === exam.id ? {
                        ...item,
                        quantity: item.quantity + 1
                    } : item);
            }
            return [
                ...prev,
                {
                    ...exam,
                    quantity: 1
                }
            ];
        });
    };
    const removeFromCart = (id)=>{
        setCartItems((prev)=>prev.map((item)=>item.id === id ? {
                    ...item,
                    quantity: item.quantity - 1
                } : item).filter((item)=>item.quantity > 0));
    };
    const updateQuantity = (id, quantity)=>{
        if (quantity <= 0) {
            setCartItems((prev)=>prev.filter((item)=>item.id !== id));
        } else {
            setCartItems((prev)=>prev.map((item)=>item.id === id ? {
                        ...item,
                        quantity
                    } : item));
        }
    };
    const clearCart = ()=>setCartItems([]);
    const totalPrice = cartItems.reduce((sum, item)=>sum + item.price * item.quantity, 0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CartContext.Provider, {
        value: {
            cartItems,
            addToCart,
            removeFromCart,
            clearCart,
            totalPrice,
            updateQuantity
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/CartContext.js",
        lineNumber: 60,
        columnNumber: 5
    }, this);
};
_s1(CartProvider, "jeyeRm/hZ/3zvXF4PAYTLSHDNRs=");
_c = CartProvider;
var _c;
__turbopack_context__.k.register(_c, "CartProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/pages/Courses.js [client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/CartContext.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/fa/index.mjs [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const initialExams = [
    {
        id: 1,
        title: "IVA2",
        description: "ارزیابی دامنه توجه دیداری و شنیداری",
        price: 500000,
        image: "/assets/dash/IVA2.png",
        category: [
            "تخصصی",
            "ویژه کلینیک‌ها"
        ],
        desc: "آزمون کامپیوتری IVA-2، روشی حرفه‌ای برای سنجش تمرکز و تشخیص دقیق ADHD بر پایه معیارهای DSM-5"
    },
    {
        id: 2,
        title: "YEMSQ",
        description: "طرحواره ناسازگار",
        price: 210000,
        image: "/assets/dash/YEMSQ.png",
        category: [
            "تخصصی",
            "ویژه کلینیک‌ها"
        ],
        desc: "پرسش‌نامه طرحواره‌های یانگ (YEMSQ)، راهی علمی و دقیق برای شناسایی ریشه‌های فکری و احساسی ناسازگار، کلیک کنید و یک قدم به خودشناسی عمیق‌تر و تغییر پایدار نزدیک‌تر شوید!"
    },
    {
        id: 3,
        title: "NEO",
        description: "شخصیت نئو",
        price: 210000,
        image: "/assets/dash/NEO.png",
        category: [
            "بزرگسالان 16 سال و بزرگتر",
            "ویژه کلینیک‌ها"
        ],
        desc: "آزمون شخصیت نئو (NEO)، یکی از دقیق‌ترین ابزارهای سنجش شخصیت بر پایه مدل پنج‌عاملی (Big Five) ، کلیک کنید و ابعاد پنهان شخصیتت رو کشف کنید! "
    },
    {
        id: 4,
        title: "GARDNER",
        description: "هوش چندگانه گاردنر",
        price: 210000,
        image: "/assets/dash/GARDNER.png",
        category: [
            "ویژه مدارس",
            "کودک و نوجوان"
        ],
        desc: "آزمون گاردنر، راهی برای کشف نوع هوش غالب تو؛ از منطق تا موسیقی و ارتباطات! کلیک کنید و هوش منحصربه‌فردتون رو بشناسید!"
    },
    {
        id: 5,
        title: "MMPI",
        description: "شخصیت مینه سوتا",
        price: 210000,
        image: "/assets/dash/MMPI.png",
        category: [
            "بزرگسالان 16 سال و بزرگتر",
            "ویژه کلینیک‌ها"
        ],
        desc: "آزمون MMPI، معتبرترین ابزار سنجش شخصیت و اختلالات روانی در روان‌شناسی بالینی ،  کلیک کنید و نگاهی عمیق‌تر به ویژگی‌های درونی‌ خود بندازید!"
    },
    {
        id: 6,
        title: "SII",
        description: "رغبت سنج شغلی و تحصیلی استرانگ",
        price: 210000,
        image: "/assets/dash/SII.png",
        category: [
            "ویژه مدارس",
            "بزرگسالان 16 سال و بزرگتر"
        ],
        desc: "تست استرانگ SII، ابزاری معتبر برای شناسایی علایق حرفه‌ای و انتخاب مسیر شغلی مناسب، برای آشنایی بیشتر کلیک کنید."
    },
    {
        id: 7,
        title: "MCMI",
        description: "چند محوری میلون ۴",
        price: 210000,
        image: "/assets/dash/MCMI.png",
        category: [
            "بزرگسالان 16 سال و بزرگتر",
            "تخصصی"
        ],
        desc: "تست میلون ۴، راهی دقیق برای شناخت عمیق شخصیت و وضعیت روانی، کلیک کنید و دیدی تازه به خودتان پیدا کنید!"
    },
    {
        id: 8,
        title: "HOLLAND",
        description: "هالند",
        price: 210000,
        image: "/assets/dash/HOLLAND.png",
        category: [
            "بزرگسالان 16 سال و بزرگتر",
            "ویژه مدارس"
        ],
        desc: "آزمون هالند، ابزاری معتبر برای شناسایی تیپ شخصیتی شغلی و انتخاب مسیر حرفه‌ای هماهنگ با علایق، کلیک کنید و ببینید چه شغل‌هایی مناسب شخصیت شماست!"
    },
    {
        id: 9,
        title: "MBTI",
        description: "سنخ‌نمای شخصیتی مایرز-بریگز",
        price: 80000,
        image: "/assets/dash/MBTI.png",
        category: [
            "ویژه مدارس",
            "بزرگسالان 16 سال و بزرگتر"
        ],
        desc: "تست MBTI نشان می‌دهد چطور فکر می‌کنید، تصمیم می‌گیرید و با دیگران تعامل دارید،  آماده‌ هستین تیپ شخصیتتان را کشف کنید و بهتر با خود و دیگران کنار بیاید؟"
    },
    {
        id: 10,
        title: "BNQ",
        description: "نیازهای اساسی گلاسر",
        price: 80000,
        image: "/assets/dash/BNQ.png",
        category: [
            "کودک و نوجوان",
            "ویژه مدارس"
        ],
        desc: "تست گلاسر (BNQ)، ابزاری برای سنجش نیازهای بنیادی انسان بر اساس تئوری انتخاب، کلیک کنید تا بیشتر آشنا شوید!"
    },
    {
        id: 11,
        title: "CAQ",
        description: "اضطراب کتل",
        price: 80000,
        image: "/assets/dash/CAQ.png",
        category: [
            "بزرگسالان 16 سال و بزرگتر",
            "کودک و نوجوان",
            "ویژه کلینیک‌ها"
        ],
        desc: "تست اضطراب کتل، ابزاری دقیق برای سنجش اضطراب پنهان و موقعیتی، کلیک کنید و میزان اضطراب را علمی و قابل اعتماد ارزیابی کنید!"
    },
    {
        id: 12,
        title: "RCPM",
        description: "هوش ریون کودکان",
        price: 30000,
        image: "/assets/dash/RCPM.png",
        category: "کودک و نوجوان",
        desc: "تست هوش ریون، ابزاری استاندارد برای سنجش هوش غیرکلامی و استدلال منطقی، کلیک کنید و توانایی‌های شناختی را به‌صورت دقیق ارزیابی کنید!"
    },
    {
        id: 13,
        title: "APM",
        description: "هوش ریون پیشرفته",
        price: 30000,
        image: "/assets/dash/APM.png",
        category: "بزرگسالان 16 سال و بزرگتر",
        desc: "تست ریون، یکی از معتبرترین ابزارهای سنجش هوش غیرکلامی و تفکر انتزاعی، کلیک کنید و با نسخه پیشرفته آن، توانایی‌های شناختی خود را دقیق‌تر بسنجید!"
    },
    {
        id: 14,
        title: "EPT",
        description: "شخصیت کارآفرین",
        price: 80000,
        image: "/assets/dash/EPT.png",
        category: [
            "بزرگسالان 16 سال و بزرگتر",
            "ویژه مدارس"
        ],
        desc: "تست EPT، ابزاری دقیق برای ارزیابی نحوه پردازش و مدیریت احساسات، کلیک کنید و درک بهتری از هوش هیجانی خود به دست آورید!"
    },
    {
        id: 15,
        title: "BARON",
        description: "هوش هیجانی بار-آن",
        price: 80000,
        image: "/assets/dash/BARON.png",
        category: "بزرگسالان 16 سال و بزرگتر",
        desc: "آزمون بارون، ابزاری معتبر برای سنجش هوش هیجانی و مهارت‌های اجتماعی، کلیک کنید و سطح هوش هیجانی خود را کشف کنید!"
    },
    {
        id: 16,
        title: "CDI",
        description: "افسردگی کودکان و نوجوانان ماریاکواس",
        price: 80000,
        image: "/assets/dash/CDI.png",
        category: [
            "کودک و نوجوان",
            "ویژه کلینیک‌ها"
        ],
        desc: "پرسشنامه افسردگی کودکان (CDI)، ابزاری معتبر برای شناسایی علائم افسردگی در کودکان و نوجوانان، کلیک کنید و سلامت روان فرزندان را بهتر ارزیابی کنید!"
    },
    {
        id: 17,
        title: "BDI",
        description: "افسردگی بک ۲",
        price: 80000,
        image: "/assets/dash/BDI.jpeg",
        category: "بزرگسالان 16 سال و بزرگتر",
        desc: "پرسشنامه بک (BDI)، ابزار دقیق سنجش شدت افسردگی، کلیک کنید و حال روانی خود را بسنجید!"
    },
    {
        id: 18,
        title: "MOCI",
        description: "وسواس فکری-عملی مادزلی",
        price: 80000,
        image: "/assets/dash/MOCI.png",
        category: [
            "بزرگسالان 16 سال و بزرگتر",
            ",ویژه کلینیک‌ها"
        ],
        desc: "آزمون MOCI، ابزار تخصصی سنجش وسواس فکری-عملی، کلیک کنید و وسواس خود را ارزیابی کنید!"
    }
];
const categories = [
    "همه",
    "کودک و نوجوان",
    "بزرگسالان 16 سال و بزرگتر",
    "تخصصی",
    "ویژه مدارس",
    "ویژه کلینیک‌ها"
];
const toPersianDigits = (num)=>num.toString().replace(/\d/g, (d)=>"۰۱۲۳۴۵۶۷۸۹"[d]);
const Courses = ()=>{
    _s();
    const { cartItems, addToCart, removeFromCart, updateQuantity } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCart"])();
    const [showControls, setShowControls] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [customAmounts, setCustomAmounts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [selectedCategory, setSelectedCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("همه");
    / ⬇️ کنترل چرخش کارت‌ها /;
    const [flippedCards, setFlippedCards] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({}); // { id: true/false }
    const toggleFlip = (id)=>setFlippedCards((prev)=>({
                ...prev,
                [id]: !prev[id]
            }));
    const filteredExams = selectedCategory === "همه" ? initialExams : initialExams.filter((exam)=>Array.isArray(exam.category) ? exam.category.includes(selectedCategory) : exam.category === selectedCategory);
    const getQuantity = (id)=>{
        const item = cartItems.find((i)=>i.id === id);
        return item ? item.quantity : 0;
    };
    const handleAddClick = (id, exam)=>{
        addToCart(exam);
        setShowControls((prev)=>({
                ...prev,
                [id]: true
            }));
        setCustomAmounts((prev)=>({
                ...prev,
                [id]: getQuantity(id) + 1
            }));
    };
    const handleRemoveClick = (id)=>{
        removeFromCart(id);
        const quantityAfterRemove = getQuantity(id) - 1;
        if (quantityAfterRemove <= 0) {
            setShowControls((prev)=>{
                const newState = {
                    ...prev
                };
                delete newState[id];
                return newState;
            });
            setCustomAmounts((prev)=>{
                const newState = {
                    ...prev
                };
                delete newState[id];
                return newState;
            });
        } else {
            setCustomAmounts((prev)=>({
                    ...prev,
                    [id]: quantityAfterRemove
                }));
        }
    };
    const handleCustomAmountChange = (e, id)=>{
        const val = e.target.value.replace(/\D/g, "");
        const quantity = val === "" ? 0 : Number(val);
        updateQuantity(id, quantity);
        if (quantity === 0) {
            setShowControls((prev)=>{
                const newState = {
                    ...prev
                };
                delete newState[id];
                return newState;
            });
            setCustomAmounts((prev)=>{
                const newState = {
                    ...prev
                };
                delete newState[id];
                return newState;
            });
        } else {
            setShowControls((prev)=>({
                    ...prev,
                    [id]: true
                }));
            setCustomAmounts((prev)=>({
                    ...prev,
                    [id]: quantity
                }));
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "container my-4",
        dir: "rtl",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "mb-4 text-center",
                children: "آزمون‌های روانشناختی"
            }, void 0, false, {
                fileName: "[project]/src/pages/Courses.js",
                lineNumber: 118,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "d-flex justify-content-center overflow-auto gap-2 mb-4 px-2 py-1",
                style: {
                    scrollbarWidth: "none"
                },
                children: categories.map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: `btn btn-sm rounded-pill px-3 py-2 fw-semibold shadow-sm flex-shrink-0 ${selectedCategory === category ? "btn-primary text-white p-x" : "btn-outline-secondary"}`,
                        onClick: ()=>setSelectedCategory(category),
                        style: {
                            whiteSpace: "nowrap",
                            minWidth: "80px",
                            transition: "all 0.3s ease"
                        },
                        children: category
                    }, category, false, {
                        fileName: "[project]/src/pages/Courses.js",
                        lineNumber: 126,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/pages/Courses.js",
                lineNumber: 121,
                columnNumber: 4
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row g-3",
                children: filteredExams.map((exam)=>{
                    const quantity = getQuantity(exam.id);
                    const controlsVisible = showControls[exam.id] || quantity > 0;
                    const isFlipped = flippedCards[exam.id] || false;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "col-12 col-md-6 col-lg-4",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flip-card-container",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `flip-card ${isFlipped ? "flipped" : ""}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "card card-e h-100 shadow-sm d-flex flex-row",
                                        style: {
                                            minHeight: "180px"
                                        },
                                        children: [
                                            exam.image && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: exam.image,
                                                alt: exam.title,
                                                className: "img-fluid rounded-circle me-3 align-self-center",
                                                style: {
                                                    width: "100px",
                                                    height: "100px",
                                                    objectFit: "cover"
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/pages/Courses.js",
                                                lineNumber: 170,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "card-body card-w d-flex flex-column justify-content-between",
                                                style: {
                                                    flex: "1"
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "d-flex justify-content-between align-items-start",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                        className: "card-title fs-6 mb-1",
                                                                        children: exam.title
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/pages/Courses.js",
                                                                        lineNumber: 188,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "card-text small mb-2",
                                                                        children: exam.description
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/pages/Courses.js",
                                                                        lineNumber: 189,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/pages/Courses.js",
                                                                lineNumber: 187,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                className: "btn btn-sm btn-light ms-1 mt-1",
                                                                style: {
                                                                    borderRadius: "50%"
                                                                },
                                                                onClick: ()=>toggleFlip(exam.id),
                                                                "aria-label": "چرخش کارت",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["FaSyncAlt"], {}, void 0, false, {
                                                                    fileName: "[project]/src/pages/Courses.js",
                                                                    lineNumber: 198,
                                                                    columnNumber: 29
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/pages/Courses.js",
                                                                lineNumber: 192,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/pages/Courses.js",
                                                        lineNumber: 186,
                                                        columnNumber: 22
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "card-text fw-bold small",
                                                        children: [
                                                            "قیمت: ",
                                                            toPersianDigits(exam.price.toLocaleString()),
                                                            " تومان"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/pages/Courses.js",
                                                        lineNumber: 202,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "d-flex align-items-center gap-2 mt-2 justify-content-end",
                                                        style: {
                                                            minHeight: "32px"
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                className: "btn btn-primary btn-sm",
                                                                style: {
                                                                    width: "100px"
                                                                },
                                                                onClick: ()=>handleAddClick(exam.id, exam),
                                                                children: "سبد خرید"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/pages/Courses.js",
                                                                lineNumber: 210,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                className: "btn btn-outline-danger btn-sm d-flex align-items-center justify-content-center",
                                                                onClick: ()=>handleRemoveClick(exam.id),
                                                                disabled: quantity === 0,
                                                                style: {
                                                                    width: "20px",
                                                                    height: "25px",
                                                                    borderRadius: "6px"
                                                                },
                                                                "aria-label": "کاهش تعداد",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["FaMinus"], {}, void 0, false, {
                                                                    fileName: "[project]/src/pages/Courses.js",
                                                                    lineNumber: 228,
                                                                    columnNumber: 23
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/pages/Courses.js",
                                                                lineNumber: 217,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "text",
                                                                dir: "rtl",
                                                                min: 0,
                                                                value: customAmounts[exam.id] ?? 0,
                                                                onChange: (e)=>handleCustomAmountChange(e, exam.id),
                                                                className: "form-control",
                                                                style: {
                                                                    width: "44px",
                                                                    height: "25px",
                                                                    textAlign: "center",
                                                                    fontSize: "1rem",
                                                                    borderRadius: "6px",
                                                                    borderColor: "#ced4da"
                                                                },
                                                                "aria-label": "تعداد"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/pages/Courses.js",
                                                                lineNumber: 231,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                className: "btn btn-outline-primary btn-sm d-flex align-items-center justify-content-center",
                                                                onClick: ()=>handleAddClick(exam.id, exam),
                                                                style: {
                                                                    width: "25px",
                                                                    height: "25px",
                                                                    borderRadius: "6px"
                                                                },
                                                                "aria-label": "افزایش تعداد",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["FaPlus"], {}, void 0, false, {
                                                                    fileName: "[project]/src/pages/Courses.js",
                                                                    lineNumber: 259,
                                                                    columnNumber: 23
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/pages/Courses.js",
                                                                lineNumber: 249,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/pages/Courses.js",
                                                        lineNumber: 206,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/pages/Courses.js",
                                                lineNumber: 182,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/pages/Courses.js",
                                        lineNumber: 165,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flip-card-back bg-back text-white p-4 rounded",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mb-3",
                                                style: {
                                                    fontSize: "13px"
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                    children: exam.desc
                                                }, void 0, false, {
                                                    fileName: "[project]/src/pages/Courses.js",
                                                    lineNumber: 286,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/pages/Courses.js",
                                                lineNumber: 285,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "btn btn-light btn-sm",
                                                children: "                      معرفی آزمون"
                                            }, void 0, false, {
                                                fileName: "[project]/src/pages/Courses.js",
                                                lineNumber: 290,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "btn btn-outline-light btn-sm mt-2",
                                                onClick: ()=>toggleFlip(exam.id),
                                                children: "بازگشت"
                                            }, void 0, false, {
                                                fileName: "[project]/src/pages/Courses.js",
                                                lineNumber: 292,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/pages/Courses.js",
                                        lineNumber: 284,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/pages/Courses.js",
                                lineNumber: 160,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/pages/Courses.js",
                            lineNumber: 159,
                            columnNumber: 15
                        }, this)
                    }, exam.id, false, {
                        fileName: "[project]/src/pages/Courses.js",
                        lineNumber: 157,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/pages/Courses.js",
                lineNumber: 147,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/pages/Courses.js",
        lineNumber: 117,
        columnNumber: 5
    }, this);
};
_s(Courses, "KuwZJ73b2Zyu3QY3rO1Jrs/NPz4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCart"]
    ];
});
_c = Courses;
const __TURBOPACK__default__export__ = Courses;
var _c;
__turbopack_context__.k.register(_c, "Courses");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/pages/shop.js [client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$pages$2f$Courses$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/pages/Courses.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$pages$2f$CognitiveMap$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/pages/CognitiveMap.js [client] (ecmascript)");
// import Key from "@/layout/key/Key";
// import VIP from "@/layout/vip/Vip";
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/CartContext.js [client] (ecmascript)"); // مسیر را اگر لازم است اصلاح کنید
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const Shop = ()=>{
    _s();
    const tabs = [
        "VIPاشتراک",
        "خرید کلید",
        "نقشه‌های شناخت",
        "آزمون های روانشناختی"
    ];
    // مقدار اولیه ثابت برای جلوگیری از ارور در SSR
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("آزمون های روانشناختی");
    // پس از لود شدن کامپوننت در کلاینت، مقدار فعال ذخیره شده را بارگذاری کن
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Shop.useEffect": ()=>{
            const storedTab = localStorage.getItem("activeTab");
            if (storedTab && tabs.includes(storedTab)) {
                setActiveTab(storedTab);
            }
        }
    }["Shop.useEffect"], []);
    // هر بار که activeTab تغییر کرد، در localStorage ذخیره شود
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Shop.useEffect": ()=>{
            localStorage.setItem("activeTab", activeTab);
        }
    }["Shop.useEffect"], [
        activeTab
    ]);
    // تابع رندر محتوای تب فعال
    const renderTabContent = ()=>{
        switch(activeTab){
            case "آزمون های روانشناختی":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$pages$2f$Courses$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                    fileName: "[project]/src/pages/shop.js",
                    lineNumber: 39,
                    columnNumber: 16
                }, this);
            case "نقشه‌های شناخت":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$pages$2f$CognitiveMap$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                    fileName: "[project]/src/pages/shop.js",
                    lineNumber: 41,
                    columnNumber: 16
                }, this);
            // case "خرید کلید":
            // return <Key />;
            // case "VIPاشتراک":
            // return <VIP />;
            default:
                return null;
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$js__$5b$client$5d$__$28$ecmascript$29$__["CartProvider"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mb-4",
            dir: "ltr",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "d-flex flex-wrap shop-color justify-content-center gap-2 sticky-top-tabs shadow-sm",
                    style: {
                        position: "sticky",
                        background: "#fef8f6",
                        top: 0,
                        zIndex: 1000,
                        backgroundColor: "white",
                        padding: "2px 0 6px 0",
                        borderBottom: "1px solid #ccc"
                    },
                    children: tabs.map((tab)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `tab-item px-3 py-2 text-nowrap rounded ${activeTab === tab ? "active-tab" : ""}`,
                            onClick: ()=>setActiveTab(tab),
                            role: "button",
                            style: {
                                minWidth: "240px",
                                textAlign: "center"
                            },
                            children: tab
                        }, tab, false, {
                            fileName: "[project]/src/pages/shop.js",
                            lineNumber: 67,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/pages/shop.js",
                    lineNumber: 54,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        marginTop: "20px"
                    }
                }, void 0, false, {
                    fileName: "[project]/src/pages/shop.js",
                    lineNumber: 81,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-100",
                    children: renderTabContent()
                }, void 0, false, {
                    fileName: "[project]/src/pages/shop.js",
                    lineNumber: 83,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/pages/shop.js",
            lineNumber: 53,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/pages/shop.js",
        lineNumber: 52,
        columnNumber: 5
    }, this);
};
_s(Shop, "gTgBTD6KQ0/v7GbCHLEnr8fexq0=");
_c = Shop;
const __TURBOPACK__default__export__ = Shop;
var _c;
__turbopack_context__.k.register(_c, "Shop");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/pages/CognitiveMap.js [client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/CartContext.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/fa/index.mjs [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$pages$2f$shop$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/pages/shop.js [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
// لیست آزمون‌ها با دسته‌بندی اضافه شده
const initialExams = [
    {
        id: 1,
        title: "مسیرشناس (استعدادیابی)",
        description: "مناسب تمامی گروه‌های سنی",
        price: 500000,
        image: "/assets/dash/TALENT.png",
        category: "عمومی",
        desc: "پکیج «مسیر شناس»، راهکاری نوین برای کشف استعدادها و انتخاب آگاهانه مسیر تحصیلی و شغلی است. با تحلیل‌های علمی و هوش مصنوعی، به شناختی دقیق‌تر از توانمندی‌ها و آینده‌ای هدفمند دست خواهید یافت."
    },
    {
        id: 2,
        title: "گام‌های مشترک (تعامل معلم و دانش‌آموز)",
        description: "۱۳ سال و بزرگتر",
        price: 210000,
        image: "/assets/dash/TEACHER_STUDENT_T.png",
        category: "مدرسه",
        desc: "پکیج «گام مشترک» با بهره‌گیری از هوش مصنوعی، ابزاری نوین برای بهبود تعامل معلم و دانش‌آموز و شناسایی دقیق توانمندی‌ها و نیازهای آموزشی است."
    },
    {
        id: 3,
        title: "گام‌های مشترک (تعامل معلم و دانش‌آموز)",
        description: "کوچکتر از ۱۳ سال",
        price: 210000,
        image: "/assets/dash/TEACHER_STUDENT_K.png",
        category: "کودک",
        desc: "«گام مشترک»، اولین پلتفرم هوش مصنوعی آموزشی در ایران، راهی نو برای شناخت دقیق‌تر دانش‌آموزان و تقویت تعامل مؤثر با آن‌ها. ابزاری هوشمند برای آموزش هدفمند و الهام‌بخش."
    },
    {
        id: 4,
        title: "راز فرزندان (تعامل والدین و فرزند)",
        description: "16 سال و بزرگتر",
        price: 210000,
        image: "/assets/dash/PARENT_CHILD_16.png",
        category: "خانواده",
        desc: "«راز فرزندان» پکیجی هوشمند برای شناخت شخصیت و استعداد کودک و تقویت ارتباط مؤثر والدین با فرزند است."
    },
    {
        id: 5,
        title: "نخبگان فردا ",
        description: "(گزینش مدارس - متوسطه اول)",
        price: 210000,
        image: "/assets/dash/SCHOOL_ENTRANCE_EXAM_6_TO_7.png",
        category: "مدرسه",
        desc: "«نخبگان فردا» ابزاری دقیق برای شناسایی استعدادهای دانش‌آموزان متوسطه اول و کمک به انتخاب مسیر تحصیلی مناسب است."
    },
    {
        id: 6,
        title: "نخبگان فردا ",
        description: "(گزینش مدارس - دبستان)",
        price: 210000,
        image: "/assets/dash/SCHOOL_ENTRANCE_EXAM_0_TO_1.png",
        category: "مدرسه",
        desc: "«نخبگان فردا» ابزاری دقیق برای ارزیابی هوش و مهارت‌های روان‌شناختی کودکان است که والدین و مدارس را در انتخاب بهترین مسیر آموزشی یاری می‌کند."
    },
    {
        id: 7,
        title: "نخبگان فردا ",
        description: "(گزینش مدارس - متوسطه دوم)",
        price: 210000,
        image: "/assets/dash/SCHOOL_ENTRANCE_EXAM_9_TO_10.png",
        category: "مدرسه",
        desc: "«نخبگان فردا» ابزار پیشرفته‌ای برای شناسایی استعدادها و توانمندی‌های دانش‌آموزان پایه متوسطه دوم در انتخاب مسیر تحصیلی مناسب است."
    },
    {
        id: 8,
        title: "مسیر شناخت",
        description: "آینده‌ساز: کشف استعدادها برای انتخاب رشته",
        price: 210000,
        image: "/assets/dash/1.png",
        comingSoon: true,
        category: "مدرسه",
        desc: ""
    },
    {
        id: 9,
        title: "آینه خانواده ",
        description: "(شناخت و پرورش روابط خانوادگی)",
        price: 80000,
        image: "/assets/dash/a7.png",
        comingSoon: true,
        category: "خانواده",
        desc: ""
    },
    {
        id: 10,
        title: "شروع آگاهانه ",
        description: "آمادگی برای فرزندآوری",
        price: 80000,
        image: "/assets/dash/part-7.jpeg",
        comingSoon: true,
        category: "خانواده",
        desc: ""
    },
    {
        id: 11,
        title: "مسیر شناخت",
        description: "مسیر طلایی کنکور",
        price: 80000,
        image: "/assets/dash/part-3.jpeg",
        comingSoon: true,
        category: "مدرسه",
        desc: ""
    },
    {
        id: 12,
        title: "ستاره‌های سازمان",
        description: "گزینش نیروی انسانی برتر",
        price: 30000,
        image: "/assets/dash/EPT.png",
        comingSoon: true,
        category: "بزرگسال",
        desc: ""
    },
    {
        id: 13,
        title: "همسفر زندگی",
        description: "مشاوره پیش از ازدواج",
        price: 30000,
        image: "/assets/dash/WhatsApp Image 2025-05-31 at 5.17.42 PM.jpeg",
        comingSoon: true,
        category: "بزرگسال",
        desc: ""
    },
    {
        id: 14,
        title: "سفر به دنیای والدین",
        description: "شناخت فرزندان از والدین",
        price: 80000,
        image: "/assets/dash/part-4.jpeg",
        comingSoon: true,
        category: "خانواده",
        desc: ""
    },
    {
        id: 15,
        title: "سفر به دنیای عشق:",
        description: "کشف رازهای روابط عاطفی",
        price: 80000,
        image: "/assets/dash/part-2.jpeg",
        comingSoon: true,
        category: "بزرگسال",
        desc: ""
    }
];
const toPersianDigits = (num)=>num.toString().replace(/\d/g, (d)=>"۰۱۲۳۴۵۶۷۸۹"[d]);
const CognitiveMap = ()=>{
    _s();
    const { cartItems, addToCart, removeFromCart, updateQuantity } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCart"])();
    const [showControls, setShowControls] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [customAmounts, setCustomAmounts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [selectedCategory, setSelectedCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("همه");
    / ⬇️ کنترل چرخش کارت‌ها /;
    const [flippedCards, setFlippedCards] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({}); // { id: true/false }
    const toggleFlip = (id)=>setFlippedCards((prev)=>({
                ...prev,
                [id]: !prev[id]
            }));
    const getQuantity = (id)=>{
        const item = cartItems.find((i)=>i.id === id);
        return item ? item.quantity : 0;
    };
    const handleAddClick = (id, exam)=>{
        addToCart(exam);
        setShowControls((prev)=>({
                ...prev,
                [id]: true
            }));
        setCustomAmounts((prev)=>({
                ...prev,
                [id]: getQuantity(id) + 1
            }));
    };
    const handleRemoveClick = (id)=>{
        removeFromCart(id);
        const quantityAfterRemove = getQuantity(id) - 1;
        if (quantityAfterRemove <= 0) {
            setShowControls((prev)=>{
                const newState = {
                    ...prev
                };
                delete newState[id];
                return newState;
            });
            setCustomAmounts((prev)=>{
                const newState = {
                    ...prev
                };
                delete newState[id];
                return newState;
            });
        } else {
            setCustomAmounts((prev)=>({
                    ...prev,
                    [id]: quantityAfterRemove
                }));
        }
    };
    const handleCustomAmountChange = (e, id)=>{
        const val = e.target.value.replace(/\D/g, "");
        const quantity = val === "" ? 0 : Number(val);
        updateQuantity(id, quantity);
        if (quantity === 0) {
            setShowControls((prev)=>{
                const newState = {
                    ...prev
                };
                delete newState[id];
                return newState;
            });
            setCustomAmounts((prev)=>{
                const newState = {
                    ...prev
                };
                delete newState[id];
                return newState;
            });
        } else {
            setShowControls((prev)=>({
                    ...prev,
                    [id]: true
                }));
            setCustomAmounts((prev)=>({
                    ...prev,
                    [id]: quantity
                }));
        }
    };
    const filteredExams = selectedCategory === "همه" ? initialExams : initialExams.filter((exam)=>exam.category === selectedCategory);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container my-4",
            dir: "rtl",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "mb-4 text-center",
                    children: "نقشه‌های شناخت"
                }, void 0, false, {
                    fileName: "[project]/src/pages/CognitiveMap.js",
                    lineNumber: 233,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "d-flex justify-content-center overflow-auto gap-2 mb-4 px-2 py-1",
                    style: {
                        scrollbarWidth: "none"
                    },
                    children: [
                        "همه",
                        "عمومی",
                        "مدرسه",
                        "کودک",
                        "خانواده",
                        "بزرگسال"
                    ].map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: `btn btn-sm rounded-pill px-3 py-2 fw-semibold shadow-sm flex-shrink-0 ${selectedCategory === category ? "btn-primary text-white p-x" : "btn-outline-secondary"}`,
                            onClick: ()=>setSelectedCategory(category),
                            style: {
                                whiteSpace: "nowrap",
                                minWidth: "80px",
                                transition: "all 0.3s ease"
                            },
                            children: category
                        }, category, false, {
                            fileName: "[project]/src/pages/CognitiveMap.js",
                            lineNumber: 240,
                            columnNumber: 2
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/pages/CognitiveMap.js",
                    lineNumber: 235,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "row g-3",
                    children: filteredExams.map((exam)=>{
                        const quantity = getQuantity(exam.id);
                        const controlsVisible = showControls[exam.id] || quantity > 0;
                        const isFlipped = flippedCards[exam.id] || false;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "col-12 col-md-6 col-lg-4",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flip-card-container",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `flip-card ${isFlipped ? "flipped" : ""}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `card card-e h-100 shadow-sm d-flex flex-row ${exam.comingSoon ? "opacity-50" : ""}`,
                                            style: {
                                                minHeight: "180px"
                                            },
                                            children: [
                                                exam.image && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                    src: exam.image,
                                                    alt: exam.title,
                                                    className: "img-fluid rounded-circle me-3 align-self-center",
                                                    style: {
                                                        width: "100px",
                                                        height: "100px",
                                                        objectFit: "cover"
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/src/pages/CognitiveMap.js",
                                                    lineNumber: 302,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "card-body card-w d-flex flex-column justify-content-between",
                                                    style: {
                                                        flex: "1"
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "d-flex justify-content-between align-items-start",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                            className: "card-title fs-6 mb-1",
                                                                            children: exam.title
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/pages/CognitiveMap.js",
                                                                            lineNumber: 320,
                                                                            columnNumber: 43
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "card-text small mb-2",
                                                                            children: exam.description
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/pages/CognitiveMap.js",
                                                                            lineNumber: 321,
                                                                            columnNumber: 43
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/pages/CognitiveMap.js",
                                                                    lineNumber: 319,
                                                                    columnNumber: 41
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    className: "btn btn-sm btn-light ms-1 mt-1",
                                                                    style: {
                                                                        borderRadius: "50%"
                                                                    },
                                                                    onClick: ()=>toggleFlip(exam.id),
                                                                    "aria-label": "چرخش کارت",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["FaSyncAlt"], {}, void 0, false, {
                                                                        fileName: "[project]/src/pages/CognitiveMap.js",
                                                                        lineNumber: 330,
                                                                        columnNumber: 43
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/pages/CognitiveMap.js",
                                                                    lineNumber: 324,
                                                                    columnNumber: 41
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/pages/CognitiveMap.js",
                                                            lineNumber: 318,
                                                            columnNumber: 36
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "card-text fw-bold small",
                                                            children: [
                                                                "قیمت: ",
                                                                toPersianDigits(exam.price.toLocaleString()),
                                                                " تومان"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/pages/CognitiveMap.js",
                                                            lineNumber: 333,
                                                            columnNumber: 19
                                                        }, this),
                                                        exam.comingSoon ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "d-flex justify-content-end",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                className: "btn btn-secondary btn-sm",
                                                                style: {
                                                                    width: "100px",
                                                                    cursor: "not-allowed"
                                                                },
                                                                disabled: true,
                                                                children: "به‌زودی"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/pages/CognitiveMap.js",
                                                                lineNumber: 339,
                                                                columnNumber: 23
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/pages/CognitiveMap.js",
                                                            lineNumber: 338,
                                                            columnNumber: 21
                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "d-flex butt align-items-center gap-2 mt-2 justify-content-end",
                                                                style: {
                                                                    minHeight: "32px"
                                                                },
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        className: "btn btn-primary btn-sm",
                                                                        style: {
                                                                            width: "100px"
                                                                        },
                                                                        onClick: ()=>handleAddClick(exam.id, exam),
                                                                        children: "سبد خرید"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/pages/CognitiveMap.js",
                                                                        lineNumber: 353,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        className: "btn btn-outline-danger btn-sm d-flex align-items-center justify-content-center",
                                                                        onClick: ()=>handleRemoveClick(exam.id),
                                                                        disabled: quantity === 0,
                                                                        style: {
                                                                            width: "25px",
                                                                            height: "25px",
                                                                            borderRadius: "6px"
                                                                        },
                                                                        "aria-label": "کاهش تعداد",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["FaMinus"], {}, void 0, false, {
                                                                            fileName: "[project]/src/pages/CognitiveMap.js",
                                                                            lineNumber: 372,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/pages/CognitiveMap.js",
                                                                        lineNumber: 361,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                        type: "text",
                                                                        dir: "rtl",
                                                                        min: 0,
                                                                        value: customAmounts[exam.id] ?? 0,
                                                                        onChange: (e)=>handleCustomAmountChange(e, exam.id),
                                                                        className: "form-control",
                                                                        style: {
                                                                            width: "44px",
                                                                            height: "25px",
                                                                            textAlign: "center",
                                                                            fontSize: "1rem",
                                                                            borderRadius: "6px",
                                                                            borderColor: "#ced4da"
                                                                        },
                                                                        "aria-label": "تعداد"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/pages/CognitiveMap.js",
                                                                        lineNumber: 375,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        className: "btn btn-outline-primary btn-sm d-flex align-items-center justify-content-center",
                                                                        onClick: ()=>handleAddClick(exam.id, exam),
                                                                        style: {
                                                                            width: "25px",
                                                                            height: "25px",
                                                                            borderRadius: "6px"
                                                                        },
                                                                        "aria-label": "افزایش تعداد",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["FaPlus"], {}, void 0, false, {
                                                                            fileName: "[project]/src/pages/CognitiveMap.js",
                                                                            lineNumber: 403,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/pages/CognitiveMap.js",
                                                                        lineNumber: 393,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/pages/CognitiveMap.js",
                                                                lineNumber: 349,
                                                                columnNumber: 21
                                                            }, this)
                                                        }, void 0, false)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/pages/CognitiveMap.js",
                                                    lineNumber: 314,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/pages/CognitiveMap.js",
                                            lineNumber: 295,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flip-card-back bg-back text-white p-4 rounded",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "mb-3",
                                                    style: {
                                                        fontSize: "13px"
                                                    },
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        children: exam.desc
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/pages/CognitiveMap.js",
                                                        lineNumber: 434,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/pages/CognitiveMap.js",
                                                    lineNumber: 433,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    className: "btn btn-light btn-sm",
                                                    children: "                      معرفی آزمون"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/pages/CognitiveMap.js",
                                                    lineNumber: 438,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    className: "btn btn-outline-light btn-sm mt-2",
                                                    onClick: ()=>toggleFlip(exam.id),
                                                    children: "بازگشت"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/pages/CognitiveMap.js",
                                                    lineNumber: 440,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/pages/CognitiveMap.js",
                                            lineNumber: 432,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/pages/CognitiveMap.js",
                                    lineNumber: 293,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/pages/CognitiveMap.js",
                                lineNumber: 292,
                                columnNumber: 15
                            }, this)
                        }, exam.id, false, {
                            fileName: "[project]/src/pages/CognitiveMap.js",
                            lineNumber: 290,
                            columnNumber: 13
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/src/pages/CognitiveMap.js",
                    lineNumber: 282,
                    columnNumber: 7
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/pages/CognitiveMap.js",
            lineNumber: 232,
            columnNumber: 5
        }, this)
    }, void 0, false);
};
_s(CognitiveMap, "KuwZJ73b2Zyu3QY3rO1Jrs/NPz4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCart"]
    ];
});
_c = CognitiveMap;
const __TURBOPACK__default__export__ = CognitiveMap;
var _c;
__turbopack_context__.k.register(_c, "CognitiveMap");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[next]/entry/page-loader.ts { PAGE => \"[project]/src/pages/CognitiveMap.js [client] (ecmascript)\" } [client] (ecmascript)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const PAGE_PATH = "/CognitiveMap";
(window.__NEXT_P = window.__NEXT_P || []).push([
    PAGE_PATH,
    ()=>{
        return __turbopack_context__.r("[project]/src/pages/CognitiveMap.js [client] (ecmascript)");
    }
]);
// @ts-expect-error module.hot exists
if (module.hot) {
    // @ts-expect-error module.hot exists
    module.hot.dispose(function() {
        window.__NEXT_P.push([
            PAGE_PATH
        ]);
    });
}
}}),
"[project]/src/pages/CognitiveMap (hmr-entry)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, m: module } = __turbopack_context__;
{
__turbopack_context__.r("[next]/entry/page-loader.ts { PAGE => \"[project]/src/pages/CognitiveMap.js [client] (ecmascript)\" } [client] (ecmascript)");
}}),
}]);

//# sourceMappingURL=%5Broot-of-the-server%5D__28de6b9f._.js.map