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
"[project]/src/pages/cognitiveMap.module.css [client] (css module)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.v({
  "Wallet": "cognitiveMap-module__SLv6lq__Wallet",
  "active": "cognitiveMap-module__SLv6lq__active",
  "active-tab": "cognitiveMap-module__SLv6lq__active-tab",
  "alert": "cognitiveMap-module__SLv6lq__alert",
  "alert-danger": "cognitiveMap-module__SLv6lq__alert-danger",
  "alert-success": "cognitiveMap-module__SLv6lq__alert-success",
  "amount-selection": "cognitiveMap-module__SLv6lq__amount-selection",
  "bg-col": "cognitiveMap-module__SLv6lq__bg-col",
  "bg-color": "cognitiveMap-module__SLv6lq__bg-color",
  "bg-custom": "cognitiveMap-module__SLv6lq__bg-custom",
  "border-custom": "cognitiveMap-module__SLv6lq__border-custom",
  "bot-message": "cognitiveMap-module__SLv6lq__bot-message",
  "btn": "cognitiveMap-module__SLv6lq__btn",
  "btn-gradient": "cognitiveMap-module__SLv6lq__btn-gradient",
  "btn-outline": "cognitiveMap-module__SLv6lq__btn-outline",
  "btn-primary": "cognitiveMap-module__SLv6lq__btn-primary",
  "btn-rounded": "cognitiveMap-module__SLv6lq__btn-rounded",
  "card": "cognitiveMap-module__SLv6lq__card",
  "card-e": "cognitiveMap-module__SLv6lq__card-e",
  "card-text": "cognitiveMap-module__SLv6lq__card-text",
  "card-title": "cognitiveMap-module__SLv6lq__card-title",
  "card-w": "cognitiveMap-module__SLv6lq__card-w",
  "chat-box": "cognitiveMap-module__SLv6lq__chat-box",
  "chat-container": "cognitiveMap-module__SLv6lq__chat-container",
  "chat-messages": "cognitiveMap-module__SLv6lq__chat-messages",
  "dark": "cognitiveMap-module__SLv6lq__dark",
  "edit": "cognitiveMap-module__SLv6lq__edit",
  "edit-icon-btn": "cognitiveMap-module__SLv6lq__edit-icon-btn",
  "form-control": "cognitiveMap-module__SLv6lq__form-control",
  "fs-4": "cognitiveMap-module__SLv6lq__fs-4",
  "label-input": "cognitiveMap-module__SLv6lq__label-input",
  "list-group": "cognitiveMap-module__SLv6lq__list-group",
  "list-group-item": "cognitiveMap-module__SLv6lq__list-group-item",
  "logo": "cognitiveMap-module__SLv6lq__logo",
  "logo-pic": "cognitiveMap-module__SLv6lq__logo-pic",
  "message": "cognitiveMap-module__SLv6lq__message",
  "notif-badge": "cognitiveMap-module__SLv6lq__notif-badge",
  "payment-card": "cognitiveMap-module__SLv6lq__payment-card",
  "payment-methods": "cognitiveMap-module__SLv6lq__payment-methods",
  "readonly-input": "cognitiveMap-module__SLv6lq__readonly-input",
  "selected": "cognitiveMap-module__SLv6lq__selected",
  "sticky-top-tabs": "cognitiveMap-module__SLv6lq__sticky-top-tabs",
  "summary-box": "cognitiveMap-module__SLv6lq__summary-box",
  "swal2-cancel": "cognitiveMap-module__SLv6lq__swal2-cancel",
  "swal2-confirm": "cognitiveMap-module__SLv6lq__swal2-confirm",
  "swal2-html-container": "cognitiveMap-module__SLv6lq__swal2-html-container",
  "swal2-popup": "cognitiveMap-module__SLv6lq__swal2-popup",
  "swal2-title": "cognitiveMap-module__SLv6lq__swal2-title",
  "tab-content-full": "cognitiveMap-module__SLv6lq__tab-content-full",
  "tab-item": "cognitiveMap-module__SLv6lq__tab-item",
  "text-col": "cognitiveMap-module__SLv6lq__text-col",
  "text-gradient": "cognitiveMap-module__SLv6lq__text-gradient",
  "text1": "cognitiveMap-module__SLv6lq__text1",
  "translate-none": "cognitiveMap-module__SLv6lq__translate-none",
  "translate-sidebar": "cognitiveMap-module__SLv6lq__translate-sidebar",
  "txt-size": "cognitiveMap-module__SLv6lq__txt-size",
  "user-message": "cognitiveMap-module__SLv6lq__user-message",
  "user-settings": "cognitiveMap-module__SLv6lq__user-settings",
  "user-settings-card": "cognitiveMap-module__SLv6lq__user-settings-card",
  "username-container": "cognitiveMap-module__SLv6lq__username-container",
  "username-display": "cognitiveMap-module__SLv6lq__username-display",
  "wallet-balance-box": "cognitiveMap-module__SLv6lq__wallet-balance-box",
  "wallet-recharge": "cognitiveMap-module__SLv6lq__wallet-recharge",
  "wallet-recharge-wrapper": "cognitiveMap-module__SLv6lq__wallet-recharge-wrapper",
  "whatsapp-float": "cognitiveMap-module__SLv6lq__whatsapp-float",
});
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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$pages$2f$cognitiveMap$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/src/pages/cognitiveMap.module.css [client] (css module)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const initialExams = [
    {
        id: 1,
        title: "مسیرشناس (استعدادیابی)",
        description: "مناسب تمامی گروه‌های سنی",
        price: 500000,
        image: "/assets/Images/TALENT.png"
    },
    {
        id: 2,
        title: "گام‌های مشترک (تعامل معلم و دانش‌آموز)",
        description: "۱۳ سال و بزرگتر",
        price: 210000,
        image: "/assets/Images/TEACHER_STUDENT_T.png"
    },
    {
        id: 3,
        title: "گام‌های مشترک (تعامل معلم و دانش‌آموز)",
        description: "کوچکتر از ۱۳ سال",
        price: 210000,
        image: "/assets/Images/TEACHER_STUDENT_K.png"
    },
    {
        id: 4,
        title: "راز فرزندان (تعامل والدین و فرزند)",
        description: "16 سال و بزرگتر",
        price: 210000,
        image: "/assets/Images/PARENT_CHILD_16.png"
    },
    {
        id: 5,
        title: "نخبگان فردا ",
        description: "(گزینش مدارس - متوسطه اول)",
        price: 210000,
        image: "/assets/Images/SCHOOL_ENTRANCE_EXAM_6_TO_7.png"
    },
    {
        id: 6,
        title: "نخبگان فردا ",
        description: "(گزینش مدارس - دبستان)",
        price: 210000,
        image: "/assets/Images/SCHOOL_ENTRANCE_EXAM_0_TO_1.png"
    },
    {
        id: 7,
        title: "نخبگان فردا ",
        description: "(گزینش مدارس - متوسطه دوم)",
        price: 210000,
        image: "/assets/Images/SCHOOL_ENTRANCE_EXAM_9_TO_10.png"
    },
    {
        id: 8,
        title: "مسیر شناخت",
        description: "آینده‌ساز: کشف استعدادها برای انتخاب رشته",
        price: 210000,
        image: "/assets/Images/a111.png",
        comingSoon: true
    },
    {
        id: 9,
        title: "آینه خانواده ",
        description: "(شناخت و پرورش روابط خانوادگی)",
        price: 80000,
        image: "/assets/Images/a7.png",
        comingSoon: true
    },
    {
        id: 10,
        title: "شروع آگاهانه ",
        description: "آمادگی برای فرزندآوری",
        price: 80000,
        image: "/assets/Images/part-7.jpeg",
        comingSoon: true
    },
    {
        id: 11,
        title: "مسیر شناخت",
        description: "مسیر طلایی کنکور",
        price: 80000,
        image: "/assets/Images/part-3.jpeg",
        comingSoon: true
    },
    {
        id: 12,
        title: "ستاره‌های سازمان",
        description: "گزینش نیروی انسانی برتر",
        price: 30000,
        image: "/assets/Images/EPT.png",
        comingSoon: true
    },
    {
        id: 13,
        title: "همسفر زندگی",
        description: "مشاوره پیش از ازدواج",
        price: 30000,
        image: "/assets/Images/WhatsApp Image 2025-05-31 at 5.17.42 PM.jpeg",
        comingSoon: true
    },
    {
        id: 14,
        title: "سفر به دنیای والدین",
        description: "شناخت فرزندان از والدین",
        price: 80000,
        image: "/assets/Images/part-4.jpeg",
        comingSoon: true
    },
    {
        id: 15,
        title: "سفر به دنیای عشق:",
        description: "کشف رازهای روابط عاطفی",
        price: 80000,
        image: "/assets/Images/part-2.jpeg",
        comingSoon: true
    }
];
const toPersianDigits = (num)=>num.toString().replace(/\d/g, (d)=>"۰۱۲۳۴۵۶۷۸۹"[d]);
const CognitiveMap = ()=>{
    _s();
    const { cartItems, addToCart, removeFromCart, updateQuantity } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCart"])();
    const [showControls, setShowControls] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [customAmounts, setCustomAmounts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({});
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
                className: "mb-4",
                children: "نقشه‌های شناخت"
            }, void 0, false, {
                fileName: "[project]/src/pages/CognitiveMap.js",
                lineNumber: 186,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row g-3",
                children: initialExams.map((exam)=>{
                    const quantity = getQuantity(exam.id);
                    const controlsVisible = showControls[exam.id] || quantity > 0;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "col-12 col-md-6 col-lg-4",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                                    lineNumber: 201,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "card-body card-w d-flex flex-column justify-content-between",
                                    style: {
                                        flex: "1"
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                    className: "card-title fs-6",
                                                    children: exam.title
                                                }, void 0, false, {
                                                    fileName: "[project]/src/pages/CognitiveMap.js",
                                                    lineNumber: 218,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "card-text small",
                                                    children: exam.description
                                                }, void 0, false, {
                                                    fileName: "[project]/src/pages/CognitiveMap.js",
                                                    lineNumber: 219,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/pages/CognitiveMap.js",
                                            lineNumber: 217,
                                            columnNumber: 19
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
                                            lineNumber: 221,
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
                                                lineNumber: 227,
                                                columnNumber: 23
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/pages/CognitiveMap.js",
                                            lineNumber: 226,
                                            columnNumber: 21
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                                                    fileName: "[project]/src/pages/CognitiveMap.js",
                                                    lineNumber: 240,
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
                                                        lineNumber: 259,
                                                        columnNumber: 25
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/pages/CognitiveMap.js",
                                                    lineNumber: 248,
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
                                                    lineNumber: 262,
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
                                                        lineNumber: 290,
                                                        columnNumber: 25
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/pages/CognitiveMap.js",
                                                    lineNumber: 280,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/pages/CognitiveMap.js",
                                            lineNumber: 236,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/pages/CognitiveMap.js",
                                    lineNumber: 213,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/pages/CognitiveMap.js",
                            lineNumber: 194,
                            columnNumber: 15
                        }, this)
                    }, exam.id, false, {
                        fileName: "[project]/src/pages/CognitiveMap.js",
                        lineNumber: 193,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/pages/CognitiveMap.js",
                lineNumber: 187,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/pages/CognitiveMap.js",
        lineNumber: 185,
        columnNumber: 5
    }, this);
};
_s(CognitiveMap, "icwVay0oJfJ0SkH8aAg4ZXmAOUE=", false, function() {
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

//# sourceMappingURL=%5Broot-of-the-server%5D__9281df64._.js.map