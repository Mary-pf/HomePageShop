"use client";
import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import { FaPlus, FaMinus, FaLightbulb } from "react-icons/fa";
import 'bootstrap/dist/css/bootstrap.min.css';
import { TbArrowBackUpDouble } from "react-icons/tb";
import "./cognitiveMap.css"
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AiFillHome } from "react-icons/ai";



const initialExams = [
  { id: 1,  slug: "iva2", title: "IVA2", description: "ارزیابی دامنه توجه دیداری و شنیداری", price: 500000, image: "/assets/dash/IVA2.png", category: ["تخصصی", "ویژه کلینیک‌ها"], desc: "آزمون کامپیوتری IVA-2، روشی حرفه‌ای برای سنجش تمرکز و تشخیص دقیق ADHD بر پایه معیارهای DSM-5" },
  { id: 2, slug:"yemsq", title: "YEMSQ", description: "طرحواره ناسازگار", price: 210000, image: "/assets/dash/YEMSQ.png", category: ["تخصصی", "ویژه کلینیک‌ها"], desc: "پرسش‌نامه طرحواره‌های یانگ (YEMSQ)، راهی علمی و دقیق برای شناسایی ریشه‌های فکری و احساسی ناسازگار، کلیک کنید و یک قدم به خودشناسی عمیق‌تر و تغییر پایدار نزدیک‌تر شوید!" },
  { id: 3, slug:"neo", title: "NEO", description: "شخصیت نئو", price: 210000, image: "/assets/dash/NEO.png", category: ["بزرگسالان 16 سال و بزرگتر", "ویژه کلینیک‌ها"], desc: "آزمون شخصیت نئو (NEO)، یکی از دقیق‌ترین ابزارهای سنجش شخصیت بر پایه مدل پنج‌عاملی (Big Five) ، کلیک کنید و ابعاد پنهان شخصیتت رو کشف کنید! " },
  { id: 4,  slug: "gardner", title: "GARDNER", description: "هوش چندگانه گاردنر", price: 210000, image: "/assets/dash/GARDNER.png", category: ["ویژه مدارس", "کودک و نوجوان"], desc: "آزمون گاردنر، راهی برای کشف نوع هوش غالب تو؛ از منطق تا موسیقی و ارتباطات! کلیک کنید و هوش منحصربه‌فردتون رو بشناسید!"  },
  { id: 5,  slug: "mmpi", title: "MMPI", description: "شخصیت مینه سوتا", price: 210000, image: "/assets/dash/MMPI.png", category: ["بزرگسالان 16 سال و بزرگتر", "ویژه کلینیک‌ها"], desc: "آزمون MMPI، معتبرترین ابزار سنجش شخصیت و اختلالات روانی در روان‌شناسی بالینی ،  کلیک کنید و نگاهی عمیق‌تر به ویژگی‌های درونی‌ خود بندازید!" },
  { id: 6,  slug: "sii", title: "SII", description: "رغبت سنج شغلی و تحصیلی استرانگ", price: 210000, image: "/assets/dash/SII.png", category: ["ویژه مدارس", "بزرگسالان 16 سال و بزرگتر"], desc: "تست استرانگ SII، ابزاری معتبر برای شناسایی علایق حرفه‌ای و انتخاب مسیر شغلی مناسب، برای آشنایی بیشتر کلیک کنید." },
  { id: 7,  slug: "mcmi", title: "MCMI", description: "چند محوری میلون ۴", price: 210000, image: "/assets/dash/MCMI.png", category: ["بزرگسالان 16 سال و بزرگتر", "تخصصی"], desc: "تست میلون ۴، راهی دقیق برای شناخت عمیق شخصیت و وضعیت روانی، کلیک کنید و دیدی تازه به خودتان پیدا کنید!" },
  { id: 8,  slug: "holland", title: "HOLLAND", description: "هالند", price: 210000, image: "/assets/dash/HOLLAND.png", category: ["بزرگسالان 16 سال و بزرگتر", "ویژه مدارس"], desc: "آزمون هالند، ابزاری معتبر برای شناسایی تیپ شخصیتی شغلی و انتخاب مسیر حرفه‌ای هماهنگ با علایق، کلیک کنید و ببینید چه شغل‌هایی مناسب شخصیت شماست!" },
  { id: 9,  slug: "mbti", title: "MBTI", description: "سنخ‌نمای شخصیتی مایرز-بریگز", price: 80000, image: "/assets/dash/MBTI.png", category: ["ویژه مدارس" , "بزرگسالان 16 سال و بزرگتر"], desc: "تست MBTI نشان می‌دهد چطور فکر می‌کنید، تصمیم می‌گیرید و با دیگران تعامل دارید،  آماده‌ هستین تیپ شخصیتتان را کشف کنید و بهتر با خود و دیگران کنار بیاید؟" },
  { id: 10,  slug: "bnq", title: "BNQ", description: "نیازهای اساسی گلاسر", price: 80000, image: "/assets/dash/BNQ.png", category: ["کودک و نوجوان", "ویژه مدارس"], desc: "تست گلاسر (BNQ)، ابزاری برای سنجش نیازهای بنیادی انسان بر اساس تئوری انتخاب، کلیک کنید تا بیشتر آشنا شوید!" },
  { id: 11,  slug: "caq", title: "CAQ", description: "اضطراب کتل", price: 80000, image: "/assets/dash/CAQ.png",   category: ["بزرگسالان 16 سال و بزرگتر", "کودک و نوجوان", "ویژه کلینیک‌ها"], desc: "تست اضطراب کتل، ابزاری دقیق برای سنجش اضطراب پنهان و موقعیتی، کلیک کنید و میزان اضطراب را علمی و قابل اعتماد ارزیابی کنید!" },
  { id: 12,  slug: "rcpm", title: "RCPM", description: "هوش ریون کودکان", price: 30000, image: "/assets/dash/RCPM.png", category: "کودک و نوجوان", desc: "تست هوش ریون، ابزاری استاندارد برای سنجش هوش غیرکلامی و استدلال منطقی، کلیک کنید و توانایی‌های شناختی را به‌صورت دقیق ارزیابی کنید!" },
  { id: 13,  slug: "apm", title: "APM", description: "هوش ریون پیشرفته", price: 30000, image: "/assets/dash/APM.png", category: "بزرگسالان 16 سال و بزرگتر", desc: "تست ریون، یکی از معتبرترین ابزارهای سنجش هوش غیرکلامی و تفکر انتزاعی، کلیک کنید و با نسخه پیشرفته آن، توانایی‌های شناختی خود را دقیق‌تر بسنجید!" },
  { id: 14,  slug: "ept", title: "EPT", description: "شخصیت کارآفرین", price: 80000, image: "/assets/dash/EPT.png", category: ["بزرگسالان 16 سال و بزرگتر", "ویژه مدارس"], desc: "تست EPT، ابزاری دقیق برای ارزیابی نحوه پردازش و مدیریت احساسات، کلیک کنید و درک بهتری از هوش هیجانی خود به دست آورید!" },
  { id: 15,  slug: "baron", title: "BARON", description: "هوش هیجانی بار-آن", price: 80000, image: "/assets/dash/BARON.png", category: "بزرگسالان 16 سال و بزرگتر", desc: "آزمون بارون، ابزاری معتبر برای سنجش هوش هیجانی و مهارت‌های اجتماعی، کلیک کنید و سطح هوش هیجانی خود را کشف کنید!" },
  { id: 16,  slug: "cdi", title: "CDI", description: "افسردگی کودکان و نوجوانان ماریاکواس", price: 80000, image: "/assets/dash/CDI.png", category: ["کودک و نوجوان", "ویژه کلینیک‌ها"], desc: "پرسشنامه افسردگی کودکان (CDI)، ابزاری معتبر برای شناسایی علائم افسردگی در کودکان و نوجوانان، کلیک کنید و سلامت روان فرزندان را بهتر ارزیابی کنید!" },
  { id: 17,  slug: "bdi", title: "BDI", description: "افسردگی بک ۲", price: 80000, image: "/assets/dash/BDI.jpeg", category: "بزرگسالان 16 سال و بزرگتر", desc: "پرسشنامه بک (BDI)، ابزار دقیق سنجش شدت افسردگی، کلیک کنید و حال روانی خود را بسنجید!" },
  { id: 18,  slug: "moci", title: "MOCI", description: "وسواس فکری-عملی مادزلی", price: 80000, image: "/assets/dash/MOCI.png", category: ["بزرگسالان 16 سال و بزرگتر", ",ویژه کلینیک‌ها"], desc: "آزمون MOCI، ابزار تخصصی سنجش وسواس فکری-عملی، کلیک کنید و وسواس خود را ارزیابی کنید!" },
];

const categories = [
  "همه",
  "کودک و نوجوان",
  "بزرگسالان 16 سال و بزرگتر",
  "تخصصی",
  "ویژه مدارس",
  "ویژه کلینیک‌ها",
];

const toPersianDigits = (num) =>
  num.toString().replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);

const Courses = () => {
  const { cartItems, addToCart, removeFromCart, updateQuantity } = useCart();
  const [showControls, setShowControls] = useState({});
  const [customAmounts, setCustomAmounts] = useState({});
  const [selectedCategory, setSelectedCategory] = useState("همه");

  const router = useRouter();
  

   / ⬇️ کنترل چرخش کارت‌ها /
  const [flippedCards, setFlippedCards] = useState({}); // { id: true/false }
  const toggleFlip = (id) =>
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));


 const filteredExams =
  selectedCategory === "همه"
    ? initialExams
    : initialExams.filter((exam) =>
        Array.isArray(exam.category)
          ? exam.category.includes(selectedCategory)
          : exam.category === selectedCategory
      );


  const getQuantity = (id) => {
    const item = cartItems.find((i) => i.id === id);
    return item ? item.quantity : 0;
  };

  const handleAddClick = (id, exam) => {
    addToCart(exam);
    setShowControls((prev) => ({ ...prev, [id]: true }));
    setCustomAmounts((prev) => ({ ...prev, [id]: getQuantity(id) + 1 }));
  };

  const handleRemoveClick = (id) => {
    removeFromCart(id);
    const quantityAfterRemove = getQuantity(id) - 1;
    if (quantityAfterRemove <= 0) {
      setShowControls((prev) => {
        const newState = { ...prev };
        delete newState[id];
        return newState;
      });
      setCustomAmounts((prev) => {
        const newState = { ...prev };
        delete newState[id];
        return newState;
      });
    } else {
      setCustomAmounts((prev) => ({ ...prev, [id]: quantityAfterRemove }));
    }
  };

  const handleCustomAmountChange = (e, id) => {
    const val = e.target.value.replace(/\D/g, "");
    const quantity = val === "" ? 0 : Number(val);
    updateQuantity(id, quantity);

    if (quantity === 0) {
      setShowControls((prev) => {
        const newState = { ...prev };
        delete newState[id];
        return newState;
      });
      setCustomAmounts((prev) => {
        const newState = { ...prev };
        delete newState[id];
        return newState;
      });
    } else {
      setShowControls((prev) => ({ ...prev, [id]: true }));
      setCustomAmounts((prev) => ({ ...prev, [id]: quantity }));
    }
  };

  return (
        <div className="cognitive-background">

    <div className="container pb-4" dir="rtl">
      {/* دکمه خانه شناور */}
            <button
              onClick={() => router.push("/")}
              className="position-fixed d-flex justify-content-center align-items-center"
              style={{
                top: "50px",
                right: "20px",
                width: "55px",
                height: "55px",
                borderRadius: "50%",
                border: "2px solid #666",
                backgroundColor: "#fff",
                zIndex: 1050,
                boxShadow: "0 0 10px rgba(0,0,0,0.1)",
                cursor: "pointer",
              }}
              aria-label="خانه"
            >
                    <AiFillHome size={24} />
            </button>
      <h2 className="mb-4 text-center pt-4">آزمون‌های روانشناختی</h2>
      {/* دسته‌بندی‌ها */}
   <div
        className="d-flex justify-content-center overflow-auto gap-2 mb-4 px-2 py-1"
        style={{ scrollbarWidth: "none" }}
      >
{categories.map((category) => (
          <button
            key={category}
            className={`btn btn-sm rounded-pill px-3 py-2 fw-semibold shadow-sm flex-shrink-0 ${
              selectedCategory === category
                ? "btn-primary text-white p-x"
                : "btn-outline-secondary"
            }`}
            onClick={() => setSelectedCategory(category)}
            style={{
              whiteSpace: "nowrap",
              minWidth: "80px",
              transition: "all 0.3s ease",
            }}
          >
            {category}
          </button>
        ))}
      </div>


      {/* لیست آزمون‌ها */}
      <div className="row g-3">
        {filteredExams.map((exam) => {
          const quantity = getQuantity(exam.id);
          const controlsVisible = showControls[exam.id] || quantity > 0;
          const isFlipped = flippedCards[exam.id] || false;

         


          return (
            <div key={exam.id} className="col-12 col-md-6 col-lg-4">
                  {/* ⬇️ ظرف چرخش */}
              <div className="flip-card-container">
                <div className={`flip-card ${isFlipped ? "flipped" : ""}`}>
                  {/* --- جلو --- */}



              <div
                className="card card-e h-100 shadow-sm d-flex flex-row"
                style={{ minHeight: "180px" }}
              >
                {exam.image && (
                  <img  loading="lazy"
                    src={exam.image}
                    alt={exam.title}
                    className="img-fluid rounded-circle me-3 align-self-center"
                    style={{
                      width: "100px",
                      height: "100px",
                      objectFit: "cover",
                    }}
                  />
                )}

                <div
                  className="card-body card-w d-flex flex-column justify-content-between"
                  style={{ flex: "1" }}
                >
                     <div className="d-flex justify-content-between align-items-start">
                          <div>
                            <h5 className="card-title fs-6 mb-1">{exam.title}</h5>
                            <p className="card-text small mb-2">{exam.description}</p>
                          </div>
                          <button
  className="btn btn-sm btn-light ms-1 mt-1 d-flex align-items-center gap-1"
  onClick={() => toggleFlip(exam.id)}
  style={{ borderRadius: "12px", color: "#f39c12", fontWeight: "bold" }}
>
  {/* <FaLightbulb style={{ fontSize: "16px" }} /> */}
  راهنما
</button>
                      </div>
          
                  <p className="card-text fw-bold small">
                    قیمت: {toPersianDigits(exam.price.toLocaleString())} تومان
                  </p>

                  <div
                    className="d-flex align-items-center gap-2 mt-2 justify-content-end"
                    style={{ minHeight: "32px" }}
                  >
                    <button
                      className="btn btn-primary btn-sm"
                      style={{ width: "100px" }}
                      onClick={() => handleAddClick(exam.id, exam)}
                    >
      <a
  href="https://portal.braintest.ir/authentication/"
  className="txt2"
  target="_blank"
  rel="noopener noreferrer"
  style={{ color: "white", textDecoration: "none" }}
>
  ورود به پنل
</a>

                    </button>
                    {/* <button
                      className="btn btn-outline-danger btn-sm d-flex align-items-center justify-content-center"
                      onClick={() => handleRemoveClick(exam.id)}
                      disabled={quantity === 0}
                      style={{
                        width: "20px",
                        height: "25px",
                        borderRadius: "6px",
                      }}
                      aria-label="کاهش تعداد"
                    >
                      <FaMinus />
                    </button> */}

                    {/* <input
                      type="text"
                      dir="rtl"
                      min={0}
                      value={customAmounts[exam.id] ?? 0}
                      onChange={(e) => handleCustomAmountChange(e, exam.id)}
                      className="form-control"
                      style={{
                        width: "44px",
                        height: "25px",
                        textAlign: "center",
                        fontSize: "1rem",
                        borderRadius: "6px",
                        borderColor: "#ced4da",
                      }}
                      aria-label="تعداد"
                    /> */}

                    {/* <button
                      className="btn btn-outline-primary btn-sm d-flex align-items-center justify-content-center"
                      onClick={() => handleAddClick(exam.id, exam)}
                      style={{
                        width: "25px",
                        height: "25px",
                        borderRadius: "6px",
                      }}
                      aria-label="افزایش تعداد"
                    >
                      <FaPlus />
                    </button> */}
                  </div>
                  {/* <div
                    className="d-flex align-items-center gap-2 mt-2 justify-content-end"
                    style={{ minHeight: "32px" }}
                    >
                    <button
                      className="btn btn-outline-md btn-sm"
                      style={{ width: "300px" }}
                      // onClick={}
                      >
                      معرفی آزمون
                    </button> */}
                    {/* <button
                      className="btn btn-outline btn-sm"
                      style={{ width: "100px" }}
                      // onClick={}
                      >
                      گزارش
                    </button> */}
                  {/* </div> */}
                </div>
              </div>
              
              <div className="flip-card-back bg-back text-white p-4 rounded">
  <p className="mb-3" style={{ fontSize: "13px" }}>
    <strong>{exam.desc}</strong>
  </p>

  <Link href={`/tests/${exam.slug}`} className="btn btn-light btn-sm">
    معرفی آزمون
  </Link>

  <button
    className="btn btn-sm mt-2"
    onClick={() => toggleFlip(exam.id)}
    style={{ transform: "rotateX(180deg)", transition: "transform 0.6s ease" }}
  >
    <TbArrowBackUpDouble size={32} color="#fff" />
  </button>
</div>

            </div>
            </div>
            </div>
          );
        })}
      </div>
    </div>
    </div>
  );
};

export default Courses;
