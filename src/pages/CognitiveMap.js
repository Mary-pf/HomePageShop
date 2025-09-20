"use client";

import React, { useEffect, useState, useRef } from "react"; // useRef را اضافه کردم
import axios from "axios";
import { useCart } from "@/context/CartContext";
import { useLoading } from "@/context/LoadingContext";
import { FaPlus, FaMinus, FaLightbulb } from "react-icons/fa";
import "./cognitiveMap.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { TbArrowBackUpDouble } from "react-icons/tb";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AiFillHome } from "react-icons/ai";

// آدرس API
const API_BASE = "https://api.braintest.ir/v1/public/products/";

// لیست اولیه‌ی نقشه‌های شناخت
const initialExams = [
  {
    id: 1,
    slug: "talent",
    title: "مسیرشناس (استعدادیابی)",
    description: "مناسب تمامی گروه‌های سنی",
    price: 2300000,
    image: "/assets/dash/TALENT.png",
    category: "عمومی",
    desc: `پکیج «مسیر شناس»، راهکاری نوین برای کشف استعدادها و انتخاب آگاهانه مسیر تحصیلی و شغلی است. با تحلیل‌های علمی و هوش مصنوعی، به شناختی دقیق‌تر از توانمندی‌ها و آینده‌ای هدفمند دست خواهید یافت.`,
  },
  {
    id: 2,
    slug: "teacher_student_t",
    title: "گام‌های مشترک (تعامل معلم و دانش‌آموز)",
    description: "۱۳ سال و بزرگتر",
    price: 2500000,
    image: "/assets/dash/TEACHER_STUDENT_T.png",
    category: "مدرسه",
    desc: "پکیج «گام مشترک» با بهره‌گیری از هوش مصنوعی، ابزاری نوین برای بهبود تعامل معلم و دانش‌آموز و شناسایی دقیق توانمندی‌ها و نیازهای آموزشی است.",
  },
  {
    id: 3,
    slug: "teacher-student-under13",
    title: "گام‌های مشترک (تعامل معلم و دانش‌آموز)",
    description: "کوچکتر از ۱۳ سال",
    price: 2500000,
    image: "/assets/dash/TEACHER_STUDENT_K.png",
    category: "کودک",
    desc: "«گام مشترک»، اولین پلتفرم هوش مصنوعی آموزشی در ایران، راهی نو برای شناخت دقیق‌تر دانش‌آموزان و تقویت تعامل مؤثر با آن‌ها. ابزاری هوشمند برای آموزش هدفمند و الهام‌بخش.",
  },
  {
    id: 4,
    slug: "parent-child-16plus",
    title: "راز فرزندان (تعامل والدین و فرزند)",
    description: "16 سال و بزرگتر",
    price: 2500000,
    image: "/assets/dash/PARENT_CHILD_16.png",
    category: "خانواده",
    desc: "«راز فرزندان» پکیجی هوشمند برای شناخت شخصیت و استعداد کودک و تقویت ارتباط مؤثر والدین با فرزند است.",
  },
  {
    id: 5,
    slug: "school-entrance-middle",
    title: "نخبگان فردا (گزینش مدارس - متوسطه اول)",
    description: "گزینش مدارس - متوسطه اول",
    price: 2500000,
    image: "/assets/dash/SCHOOL_ENTRANCE_EXAM_6_TO_7.png",
    category: "مدرسه",
    desc: "«نخبگان فردا» ابزاری دقیق برای شناسایی استعدادهای دانش‌آموزان متوسطه اول و کمک به انتخاب مسیر تحصیلی مناسب است.",
  },
  {
    id: 6,
    slug: "school-entrance-primary",
    title: "نخبگان فردا (گزینش مدارس - دبستان)",
    description: "گزینش مدارس - دبستان",
    price: 2500000,
    image: "/assets/dash/SCHOOL_ENTRANCE_EXAM_0_TO_1.png",
    category: "مدرسه",
    desc: "«نخبگان فردا» ابزاری دقیق برای ارزیابی هوش و مهارت‌های روان‌شناختی کودکان است که والدین و مدارس را در انتخاب بهترین مسیر آموزشی یاری می‌کند.",
  },
  {
    id: 7,
    slug: "school_entrance_exam_9_to_10",
    title: "نخبگان فردا (گزینش مدارس - متوسطه دوم)",
    description: "گزینش مدارس - متوسطه دوم",
    price: 2500000,
    image: "/assets/dash/SCHOOL_ENTRANCE_EXAM_9_TO_10.png",
    category: "مدرسه",
    desc: "«نخبگان فردا» ابزار پیشرفته‌ای برای شناسایی استعدادها و توانمندی‌های دانش‌آموزان پایه متوسطه دوم در انتخاب مسیر تحصیلی مناسب است.",
  },
  {
    id: 8,
    slug: "study-path",
    title: "مسیر شناخت (آینده‌ساز)",
    description: "کشف استعدادها برای انتخاب رشته (دهم تا دوازدهم)",
    price: 2500000,
    image: "/assets/dash/1.png",
    comingSoon: true,
    category: "مدرسه",
    desc: "«مسیر شناخت آینده ساز» به دانش‌آموزان دهم تا دوازدهم کمک می‌کند استعداد و علایق‌شان را بشناسند و انتخاب رشته‌ای آگاهانه و هدفمند داشته باشند.",
  },
  {
    id: 9,
    slug: "family-mirror",
    title: "آینه خانواده",
    description: "شناخت و پرورش روابط خانوادگی",
    price: 2500000,
    image: "/assets/dash/a7.png",
    comingSoon: true,
    category: "خانواده",
    desc: "پکیج «آینده خانواده» به بهبود روابط و افزایش تفاهم و صمیمیت در خانواده‌ها کمک می‌کند.",
  },
  {
    id: 10,
    slug: "conscious",
    title: "شروع آگاهانه",
    description: "آمادگی برای فرزندآوری",
    price: 2500000,
    image: "/assets/dash/part-7.jpeg",
    comingSoon: true,
    category: "خانواده",
    desc: "پکیج «شروع آگاهانه» به زوج‌ها کمک می‌کند با آمادگی کامل جسمی و روانی وارد فرزندآوری شوند، نگرانی‌ها را برطرف کنند و آینده‌ای سالم‌تر برای خانواده بسازند.",
  },
  {
    id: 11,
    slug: "job-personality",
    title: "مسیر شناخت (مسیر طلایی کنکور)",
    description: "مسیر طلایی کنکور",
    price: 2500000,
    image: "/assets/dash/part-3.jpeg",
    comingSoon: true,
    category: "مدرسه",
    desc: "پکیج «مسیر طلایی کنکور» به دانش‌آموزان کنکوری کمک می‌کند با تحلیل استعدادها و علایق، رشته مناسب را انتخاب کنند و با اطمینان مسیر موفقیت تحصیلی و شغلی خود را بسازند.",
  },
  {
    id: 12,
    slug: "organization-stars",
    title: "ستاره‌های سازمان",
    description: "گزینش نیروی انسانی برتر",
    price: 2500000,
    image: "/assets/dash/EPT.png",
    comingSoon: true,
    category: "بزرگسال",
    desc: "پکیج «ستاره‌های سازمان» به سازمان‌ها کمک می‌کند بهترین نیروها را با ارزیابی علمی انتخاب و جذب کنند. مناسب مدیران منابع انسانی است.",
  },
  {
    id: 13,
    slug: "life-companion",
    title: "همسفر زندگی",
    description: "مشاوره پیش از ازدواج",
    price: 2500000,
    image: "/assets/dash/WhatsApp Image 2025-05-31 at 5.17.42 PM.jpeg",
    comingSoon: true,
    category: "بزرگسال",
    desc: "پکیج «همسفر زندگی» راهنمای پیش از ازدواج برای ساختن رابطه‌ای مستحکم و آگاهانه است که مهارت‌های ارتباطی و سازگاری را به زوج‌ها می‌آموزد.",
  },
  {
    id: 14,
    slug: "parents-world",
    title: "سفر به دنیای والدین",
    description: "شناخت فرزندان از والدین",
    price: 2500000,
    image: "/assets/dash/part-4.jpeg",
    comingSoon: true,
    category: "خانواده",
    desc: "پکیج «سفر به دنیای والدین» به کودکان کمک می‌کند والدین‌شان را بهتر بفهمند و ارتباط بهتری با آنها داشته باشند.",
  },
  {
    id: 15,
    slug: "love-journey",
    title: "سفر به دنیای عشق",
    description: "کشف رازهای روابط عاطفی",
    price: 2500000,
    image: "/assets/dash/part-2.jpeg",
    comingSoon: true,
    category: "بزرگسال",
    desc: "پکیج «سفر به دنیای عشق» به شما کمک می‌کند روابط عاشقانه‌تان را بهتر بفهمید، مهارت‌های ارتباطی را یاد بگیرید و با افزایش تفاهم و اعتماد، رابطه‌ای پایدار و پرمحبت بسازید.",
  },
];

const toPersianDigits = (num) =>
  num?.toString().replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]) || "۰";

const CognitiveMap = () => {
  const { showLoader, hideLoader } = useLoading();
  const { cartItems, addToCart, removeFromCart, updateQuantity } = useCart();
  const router = useRouter();

  // State ها
  const [exams, setExams] = useState(initialExams); // لیست اصلی که آپدیت می‌شود
  const [loadingExams, setLoadingExams] = useState(false); // وضعیت بارگذاری

  const [showControls, setShowControls] = useState({});
  const [customAmounts, setCustomAmounts] = useState({});
  const [selectedCategory, setSelectedCategory] = useState("همه");

  // ⬇️ کنترل چرخش کارت‌ها
  const [flippedCards, setFlippedCards] = useState({});

  // ⬇️ رفرنس برای جلوگیری از اجرای مجدد در StrictMode
  const didFetchRef = useRef(false);

  const toggleFlip = (id) =>
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));

 useEffect(() => {
  async function fetchPrices() {
    try {
      showLoader("در حال بارگذاری آزمون‌ها...");
      const res = await axios.get("https://api.braintest.ir/v1/public/products/");
      
      
      let apiTests = [];
if (res.data?.products) {
  apiTests = [...(res.data.products.tests || []), ...(res.data.products.roadmaps || [])];
} else {
  apiTests = [...(res.data.tests || []), ...(res.data.roadmaps || [])];
}


      
      if (apiTests.length === 0) {
        return;
      }

      const priceMap = {};
      apiTests.forEach((p, index) => {
        console.log(`آیتم ${index}:`, p);
        
        const price = p?.price != null ? Number(p.price) : undefined;
        
        const possibleKeys = [
          p?.handler_data?.id,
          p?.slug,
          p?.title,
          p?.name,
          p?.code,
          p?.id
        ].filter(Boolean).map(k => k.toString().toLowerCase());
        
        console.log(`کلیدهای ممکن برای آیتم ${index}:`, possibleKeys);
        
        possibleKeys.forEach(key => {
          priceMap[key] = price;
          if (key.includes("تست")) {
            const withoutTest = key.replace(/تست\s*/g, "");
            priceMap[withoutTest] = price;
          }
        });
      });

      console.log("📌 priceMap نهایی:", priceMap);

      setExams((prev) =>
        prev.map((e) => {
          const possibleKeys = [
            e.slug,
            e.title,
            e.id?.toString(),
            `تست ${e.title}`,
            `test ${e.slug}`
          ].filter(Boolean).map(k => k.toLowerCase());
          
          let apiPrice;
          for (const key of possibleKeys) {
            if (priceMap[key] !== undefined) {
              apiPrice = priceMap[key];
              console.log(`✅ قیمت پیدا شد برای ${e.title} با کلید ${key}: ${apiPrice}`);
              break;
            }
          }

          if (apiPrice !== undefined && !Number.isNaN(apiPrice)) {
            return { ...e, price: apiPrice };
          }
          
          console.log(`❌ قیمت پیدا نشد برای ${e.title}`);
          return e;
        })
      );
    } catch (err) {
      console.error("❌ خطا در دریافت قیمت‌ها:", err);
      console.error("جزئیات خطا:", err.response);
    } finally {
      hideLoader();
    }
  }

  fetchPrices();
}, [showLoader, hideLoader]);

  const getQuantity = (id) => {
    const item = cartItems.find((i) => i.id === id);
    return item ? item.quantity : 0;
  };

  const handleAddClick = (id, exam) => {
    if (exam.comingSoon) return;
    addToCart(exam);
    setShowControls((prev) => ({ ...prev, [id]: true }));
    setCustomAmounts((prev) => ({ ...prev, [id]: getQuantity(id) + 1 }));
  };

  const handleRemoveClick = (id) => {
    removeFromCart(id);
    const quantityAfterRemove = getQuantity(id) - 1;
    if (quantityAfterRemove <= 0) {
      const newShowControls = { ...showControls };
      delete newShowControls[id];
      setShowControls(newShowControls);

      const newCustomAmounts = { ...customAmounts };
      delete newCustomAmounts[id];
      setCustomAmounts(newCustomAmounts);
    } else {
      setCustomAmounts((prev) => ({ ...prev, [id]: quantityAfterRemove }));
    }
  };

  const handleCustomAmountChange = (e, id) => {
    const val = e.target.value.replace(/\D/g, "");
    const quantity = val === "" ? 0 : Number(val);
    updateQuantity(id, quantity);

    if (quantity === 0) {
      const newShowControls = { ...showControls };
      delete newShowControls[id];
      setShowControls(newShowControls);

      const newCustomAmounts = { ...customAmounts };
      delete newCustomAmounts[id];
      setCustomAmounts(newCustomAmounts);
    } else {
      setShowControls((prev) => ({ ...prev, [id]: true }));
      setCustomAmounts((prev) => ({ ...prev, [id]: quantity }));
    }
  };

  // **** استفاده از state به‌روز شده `exams` به جای `initialExams` ****
  const filteredExams =
    selectedCategory === "همه"
      ? exams
      : exams.filter((exam) => exam.category === selectedCategory);

  return (
    <>
      {/* <Shop /> */}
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

          <h2 className="mb-4 pt-4 text-center">نقشه‌های شناخت</h2>

          {loadingExams && (
            <div className="text-center mb-3">
              <div
                className="spinner-border text-primary"
                role="status"
                style={{ width: "1.5rem", height: "1.5rem" }}
              >
                <span className="visually-hidden">در حال بارگذاری...</span>
              </div>
              <span className="ms-2">در حال به‌روزرسانی قیمت‌ها...</span>
            </div>
          )}

          <div
            className="d-flex justify-content-center overflow-auto gap-2 mb-4 px-2 py-1"
            style={{ scrollbarWidth: "none" }}
          >
            {["همه", "عمومی", "مدرسه", "کودک", "خانواده", "بزرگسال"].map(
              (category) => (
                <button
                  key={category}
                  className={`btn btn-sm rounded-pill px-3 py-2 fw-semibold shadow-sm flex-shrink-0 ${
                    selectedCategory === category
                      ? "btn-primary btn-outline-light text-dark p-x"
                      : "btn-light text-secondary"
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
              )
            )}
          </div>

          <div className="row g-3">
            {filteredExams.map((exam) => {
              const quantity = getQuantity(exam.id);
              // const controlsVisible = showControls[exam.id] || quantity > 0;
              const isFlipped = flippedCards[exam.id] || false;

              return (
                <div key={exam.id} className="col-12 col-md-6 col-lg-4">
                  {/* ⬇️ ظرف چرخش */}
                  <div className="flip-card-container">
                    <div
                      className={`flip-card ${isFlipped ? "flipped" : ""}`}
                    >
                      {/* --- جلو --- */}
                      <div
                        className={`card card-e h-100 shadow-sm d-flex flex-row ${
                          exam.comingSoon ? "opacity-50" : ""
                        }`}
                        style={{ minHeight: "180px" }}
                      >
                        {exam.image && (
                          <img
                            loading="lazy"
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
                              <h5 className="card-title fs-6 mb-1">
                                {exam.title}
                              </h5>
                              <p className="card-text small mb-2">
                                {exam.description}
                              </p>
                            </div>

                            <button
                              className="btn btn-sm btn-light ms-1 mt-1 d-flex align-items-center gap-1"
                              onClick={() => toggleFlip(exam.id)}
                              aria-label="چرخش کارت"
                              style={{
                                borderRadius: "12px",
                                color: "#f39c12",
                                fontWeight: "bold",
                                fontSize: "0.9rem",
                              }}
                            >
                              راهنما
                            </button>
                          </div>
                          <p className="card-text fw-bold small">
                            قیمت:{" "}
                            {toPersianDigits(
                              exam.price?.toLocaleString()
                            )}{" "}
                            تومان
                          </p>

                          {exam.comingSoon ? (
                            <div className="d-flex justify-content-end">
                              <button
                                className="btn btn-secondary btn-sm"
                                style={{
                                  width: "100px",
                                  cursor: "not-allowed",
                                }}
                                disabled
                              >
                                به‌زودی
                              </button>
                            </div>
                          ) : (
                            <>
                              <div
                                className="d-flex butt align-items-center gap-2 mt-2 justify-content-end"
                                style={{ minHeight: "32px" }}
                              >
                                <button
                                  className="btn btn-primary btn-sm"
                                  style={{ width: "100px" }}
                                  onClick={() => handleAddClick(exam.id, exam)}
                                >
                                  <a
                                    href="https://app.braintest.ir/"
                                    className="txt2"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                      color: "white",
                                      textDecoration: "none",
                                    }}
                                  >
                                    ورود به پنل
                                  </a>
                                </button>
                              </div>
                            </>
                          )}
                        </div>
                      </div>

                      {/* --- پشت کارت --- */}
                      <div className="flip-card-back bg-back text-white p-4 rounded">
                        <p className="mb-3" style={{ fontSize: "13px" }}>
                          <strong>{exam.desc}</strong>
                        </p>

                        <Link
                          href={`/tests/${exam.slug}`}
                          className="btn btn-light btn-sm"
                        >
                          معرفی
                        </Link>

                        <button
                          className="btn btn-sm mt-2"
                          onClick={() => toggleFlip(exam.id)}
                          style={{
                            transform: "rotateX(180deg)",
                            transition: "transform 0.6s ease",
                          }}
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
    </>
  );
};

export default CognitiveMap;