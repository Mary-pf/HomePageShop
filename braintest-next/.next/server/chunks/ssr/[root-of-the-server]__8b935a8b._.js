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
"[project]/src/pages/Courses.js [ssr] (ecmascript)": ((__turbopack_context__) => {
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
    const { cartItems, addToCart, removeFromCart, updateQuantity } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["useCart"])();
    const [showControls, setShowControls] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({});
    const [customAmounts, setCustomAmounts] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({});
    const [selectedCategory, setSelectedCategory] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("همه");
    / ⬇️ کنترل چرخش کارت‌ها /;
    const [flippedCards, setFlippedCards] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({}); // { id: true/false }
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "container my-4",
        dir: "rtl",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                className: "mb-4 text-center",
                children: "آزمون‌های روانشناختی"
            }, void 0, false, {
                fileName: "[project]/src/pages/Courses.js",
                lineNumber: 118,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "d-flex justify-content-center overflow-auto gap-2 mb-4 px-2 py-1",
                style: {
                    scrollbarWidth: "none"
                },
                children: categories.map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "row g-3",
                children: filteredExams.map((exam)=>{
                    const quantity = getQuantity(exam.id);
                    const controlsVisible = showControls[exam.id] || quantity > 0;
                    const isFlipped = flippedCards[exam.id] || false;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "col-12 col-md-6 col-lg-4",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "flip-card-container",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: `flip-card ${isFlipped ? "flipped" : ""}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "card card-e h-100 shadow-sm d-flex flex-row",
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
                                                fileName: "[project]/src/pages/Courses.js",
                                                lineNumber: 170,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "card-body card-w d-flex flex-column justify-content-between",
                                                style: {
                                                    flex: "1"
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                        className: "d-flex justify-content-between align-items-start",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h5", {
                                                                        className: "card-title fs-6 mb-1",
                                                                        children: exam.title
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/pages/Courses.js",
                                                                        lineNumber: 188,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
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
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                                className: "btn btn-sm btn-light ms-1 mt-1",
                                                                style: {
                                                                    borderRadius: "50%"
                                                                },
                                                                onClick: ()=>toggleFlip(exam.id),
                                                                "aria-label": "چرخش کارت",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$ssr$5d$__$28$ecmascript$29$__["FaLightbulb"], {}, void 0, false, {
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
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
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
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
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
                                                                fileName: "[project]/src/pages/Courses.js",
                                                                lineNumber: 210,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                                className: "btn btn-outline-danger btn-sm d-flex align-items-center justify-content-center",
                                                                onClick: ()=>handleRemoveClick(exam.id),
                                                                disabled: quantity === 0,
                                                                style: {
                                                                    width: "20px",
                                                                    height: "25px",
                                                                    borderRadius: "6px"
                                                                },
                                                                "aria-label": "کاهش تعداد",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$ssr$5d$__$28$ecmascript$29$__["FaMinus"], {}, void 0, false, {
                                                                    fileName: "[project]/src/pages/Courses.js",
                                                                    lineNumber: 228,
                                                                    columnNumber: 23
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/pages/Courses.js",
                                                                lineNumber: 217,
                                                                columnNumber: 21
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
                                                                fileName: "[project]/src/pages/Courses.js",
                                                                lineNumber: 231,
                                                                columnNumber: 21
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "flip-card-back bg-back text-white p-4 rounded",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                className: "mb-3",
                                                style: {
                                                    fontSize: "13px"
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("strong", {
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
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                className: "btn btn-light btn-sm",
                                                children: "                      معرفی آزمون"
                                            }, void 0, false, {
                                                fileName: "[project]/src/pages/Courses.js",
                                                lineNumber: 290,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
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
const __TURBOPACK__default__export__ = Courses;
}}),

};

//# sourceMappingURL=%5Broot-of-the-server%5D__8b935a8b._.js.map