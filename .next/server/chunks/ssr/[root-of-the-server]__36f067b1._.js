module.exports = {

"[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("react/jsx-dev-runtime", () => require("react/jsx-dev-runtime"));

module.exports = mod;
}}),
"[project]/src/context/CartContext.js [ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "CartProvider": (()=>CartProvider),
    "useCart": (()=>useCart)
});
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
"use client";
;
;
const CartContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["createContext"])({
    cartItems: [],
    addToCart: ()=>{},
    removeFromCart: ()=>{},
    updateQuantity: ()=>{},
    clearCart: ()=>{},
    totalPrice: 0
});
const useCart = ()=>(0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useContext"])(CartContext);
const CartProvider = ({ children })=>{
    const [cartItems, setCartItems] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(CartContext.Provider, {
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
}}),
"[project]/src/pages/CognitiveMap.js [ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/CartContext.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/fa/index.mjs [ssr] (ecmascript)");
"use client";
;
;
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
    const { cartItems, addToCart, removeFromCart, updateQuantity } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["useCart"])();
    const [showControls, setShowControls] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({});
    const [customAmounts, setCustomAmounts] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({});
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "container my-4",
        dir: "rtl",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                className: "mb-4 text-center",
                children: "نقشه‌های شناخت"
            }, void 0, false, {
                fileName: "[project]/src/pages/CognitiveMap.js",
                lineNumber: 188,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "row g-3",
                children: initialExams.map((exam)=>{
                    const quantity = getQuantity(exam.id);
                    const controlsVisible = showControls[exam.id] || quantity > 0;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "col-12 col-md-6 col-lg-4",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: `card card-e h-100 shadow-sm d-flex flex-row ${exam.comingSoon ? "opacity-50" : ""}`,
                            style: {
                                minHeight: "180px"
                            },
                            children: [
                                exam.image && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("img", {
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
                                    lineNumber: 203,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "card-body card-w d-flex flex-column justify-content-between",
                                    style: {
                                        flex: "1"
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h5", {
                                                    className: "card-title fs-6",
                                                    children: exam.title
                                                }, void 0, false, {
                                                    fileName: "[project]/src/pages/CognitiveMap.js",
                                                    lineNumber: 220,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                    className: "card-text small",
                                                    children: exam.description
                                                }, void 0, false, {
                                                    fileName: "[project]/src/pages/CognitiveMap.js",
                                                    lineNumber: 221,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/pages/CognitiveMap.js",
                                            lineNumber: 219,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                            className: "card-text fw-bold small",
                                            children: [
                                                "قیمت: ",
                                                toPersianDigits(exam.price.toLocaleString()),
                                                " تومان"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/pages/CognitiveMap.js",
                                            lineNumber: 223,
                                            columnNumber: 19
                                        }, this),
                                        exam.comingSoon ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            className: "d-flex justify-content-end",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                className: "btn btn-secondary btn-sm",
                                                style: {
                                                    width: "100px",
                                                    cursor: "not-allowed"
                                                },
                                                disabled: true,
                                                children: "به‌زودی"
                                            }, void 0, false, {
                                                fileName: "[project]/src/pages/CognitiveMap.js",
                                                lineNumber: 229,
                                                columnNumber: 23
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/pages/CognitiveMap.js",
                                            lineNumber: 228,
                                            columnNumber: 21
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            className: "d-flex align-items-center gap-2 mt-2 justify-content-end",
                                            style: {
                                                minHeight: "32px"
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                    className: "btn btn-primary btn-sm",
                                                    style: {
                                                        width: "100px"
                                                    },
                                                    onClick: ()=>handleAddClick(exam.id, exam),
                                                    children: "سبد خرید"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/pages/CognitiveMap.js",
                                                    lineNumber: 242,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                    className: "btn btn-outline-danger btn-sm d-flex align-items-center justify-content-center",
                                                    onClick: ()=>handleRemoveClick(exam.id),
                                                    disabled: quantity === 0,
                                                    style: {
                                                        width: "25px",
                                                        height: "25px",
                                                        borderRadius: "6px"
                                                    },
                                                    "aria-label": "کاهش تعداد",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$ssr$5d$__$28$ecmascript$29$__["FaMinus"], {}, void 0, false, {
                                                        fileName: "[project]/src/pages/CognitiveMap.js",
                                                        lineNumber: 261,
                                                        columnNumber: 25
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/pages/CognitiveMap.js",
                                                    lineNumber: 250,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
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
                                                    lineNumber: 264,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                    className: "btn btn-outline-primary btn-sm d-flex align-items-center justify-content-center",
                                                    onClick: ()=>handleAddClick(exam.id, exam),
                                                    style: {
                                                        width: "25px",
                                                        height: "25px",
                                                        borderRadius: "6px"
                                                    },
                                                    "aria-label": "افزایش تعداد",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$ssr$5d$__$28$ecmascript$29$__["FaPlus"], {}, void 0, false, {
                                                        fileName: "[project]/src/pages/CognitiveMap.js",
                                                        lineNumber: 292,
                                                        columnNumber: 25
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/pages/CognitiveMap.js",
                                                    lineNumber: 282,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/pages/CognitiveMap.js",
                                            lineNumber: 238,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/pages/CognitiveMap.js",
                                    lineNumber: 215,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/pages/CognitiveMap.js",
                            lineNumber: 196,
                            columnNumber: 15
                        }, this)
                    }, exam.id, false, {
                        fileName: "[project]/src/pages/CognitiveMap.js",
                        lineNumber: 195,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/pages/CognitiveMap.js",
                lineNumber: 189,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/pages/CognitiveMap.js",
        lineNumber: 187,
        columnNumber: 5
    }, this);
};
const __TURBOPACK__default__export__ = CognitiveMap;
}}),

};

//# sourceMappingURL=%5Broot-of-the-server%5D__36f067b1._.js.map