"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "@/context/CartContext";
import { useLoading } from "@/context/LoadingContext";
import 'bootstrap/dist/css/bootstrap.min.css';
import { TbArrowBackUpDouble } from "react-icons/tb";
import "./cognitiveMap.css";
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

const categories = ["همه","کودک و نوجوان","بزرگسالان 16 سال و بزرگتر","تخصصی","ویژه مدارس","ویژه کلینیک‌ها"];

const toPersianDigits = (num) => num.toString().replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);

export default function Courses() {
  const { cartItems, addToCart, removeFromCart, updateQuantity } = useCart();
  const { showLoader, hideLoader } = useLoading();
  const [exams, setExams] = useState(initialExams);
  const [selectedCategory, setSelectedCategory] = useState("همه");
  const [flippedCards, setFlippedCards] = useState({});

  const router = useRouter();

 useEffect(() => {
  async function fetchPrices() {
    try {
      showLoader("در حال بارگذاری آزمون‌ها...");
      const res = await axios.get("https://api.braintest.ir/v1/public/products/");
      
      // لاگ کل response
      console.log("🔴 کل Response:", res);
      console.log("🔴 res.data:", res.data);
      console.log("🔴 res.data.products:", res.data?.products);
      console.log("🔴 res.data.tests:", res.data?.tests);
      console.log("🔴 res.data.products?.tests:", res.data?.products?.tests);
      
      // بررسی مسیرهای مختلف
      let apiTests = [];
      
      // احتمال اول: res.data.products.tests (مثل کد اول شما)
      if (res.data?.products?.tests) {
        apiTests = res.data.products.tests;
        console.log("✅ داده از res.data.products.tests گرفته شد");
      }
      // احتمال دوم: res.data.tests (مثل کد دوم)
      else if (res.data?.tests) {
        apiTests = res.data.tests;
        console.log("✅ داده از res.data.tests گرفته شد");
      }
      // احتمال سوم: res.data مستقیماً آرایه است
      else if (Array.isArray(res.data)) {
        apiTests = res.data;
        console.log("✅ داده از res.data مستقیم گرفته شد");
      }
      // احتمال چهارم: res.data.data
      else if (res.data?.data) {
        apiTests = res.data.data;
        console.log("✅ داده از res.data.data گرفته شد");
      }

      console.log("🔹 apiTests نهایی:", apiTests);
      console.log("🔹 تعداد آیتم‌ها:", apiTests.length);
      
      if (apiTests.length === 0) {
        console.error("⚠️ هیچ آزمونی از API دریافت نشد!");
        return;
      }

      // ادامه کد mapping...
      const priceMap = {};
      apiTests.forEach((p, index) => {
        console.log(`آیتم ${index}:`, p);
        
        // استخراج قیمت
        const price = p?.price != null ? Number(p.price) : undefined;
        
        // تلاش برای یافتن کلیدهای مختلف
        const possibleKeys = [
          p?.handler_data?.id,
          p?.slug,
          p?.title,
          p?.name,
          p?.code,
          p?.id
        ].filter(Boolean).map(k => k.toString().toLowerCase());
        
        console.log(`کلیدهای ممکن برای آیتم ${index}:`, possibleKeys);
        
        // ذخیره قیمت با تمام کلیدهای ممکن
        possibleKeys.forEach(key => {
          priceMap[key] = price;
          // اگر کلید شامل "تست" است، بدون "تست" هم ذخیره کن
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

  const toggleFlip = (id) => setFlippedCards((s) => ({ ...s, [id]: !s[id] }));

  const filteredExams = selectedCategory === 'همه' ? exams : exams.filter(exam => Array.isArray(exam.category) ? exam.category.includes(selectedCategory) : exam.category === selectedCategory);

  const getQuantity = (id) => { const it = cartItems.find(i => i.id === id); return it ? it.quantity : 0; };

  const handleAddClick = (id, exam) => { addToCart(exam); };

  return (
    <div className="cognitive-background">
      <div className="container pb-4" dir="rtl">
        <button onClick={() => router.push('/')} className="position-fixed d-flex justify-content-center align-items-center" style={{ top: 50, right: 20, width: 55, height: 55, borderRadius: '50%', border: '2px solid #666', backgroundColor: '#fff', zIndex: 1050 }} aria-label="خانه">
          <AiFillHome size={24} />
        </button>

        <h2 className="mb-4 text-center pt-4">آزمون‌های روانشناختی</h2>

        <div className="d-flex justify-content-center overflow-auto gap-2 mb-4 px-2 py-1 categories-container">
  {categories.map(c => (
    <button
      key={c}
      className={`btn btn-sm rounded-pill px-3 py-2 fw-semibold shadow-sm flex-shrink-0 ${selectedCategory===c? 'btn-primary text-white':'btn-light text-secondary'}`}
      onClick={() => setSelectedCategory(c)}
    >
      {c}
    </button>
  ))}
</div>


        <div className="row g-3">
          {filteredExams.map(exam => (
            <div key={exam.id} className="col-12 col-md-6 col-lg-4">
              <div className="flip-card-container">
                <div className={`flip-card ${flippedCards[exam.id] ? 'flipped' : ''}`}>

                  <div className="card card-e h-100 shadow-sm d-flex flex-row" style={{ minHeight: 180 }}>
                    {exam.image && <img loading="lazy" src={exam.image} alt={exam.title} className="img-fluid rounded-circle me-3 align-self-center" style={{ width:100, height:100, objectFit:'cover' }} />}

                    <div className="card-body card-w d-flex flex-column justify-content-between" style={{ flex: 1 }}>
                      <div className="d-flex justify-content-between align-items-start">
                        <div>
                          <h5 className="card-title fs-6 mb-1">{exam.title}</h5>
                          <p className="card-text small mb-2">{exam.description}</p>
                        </div>
                        <button className="btn btn-sm btn-light ms-1 mt-1" onClick={() => toggleFlip(exam.id)} style={{ borderRadius:12, color:'#f39c12', fontWeight:'bold', whiteSpace: "nowrap" }}>راهنما</button>
                      </div>

                      <p className="card-text fw-bold small">قیمت: {toPersianDigits((exam.price||0).toLocaleString())} تومان</p>

                      <div className="d-flex align-items-center gap-2 mt-2 justify-content-end">
                        <button className="btn btn-primary btn-sm" style={{ width:100 }} onClick={() => handleAddClick(exam.id, exam)}>
                          <a href="https://app.braintest.ir/" target="_blank" rel="noopener noreferrer" style={{ color:'white', textDecoration:'none' }}>ورود به پنل</a>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flip-card-back bg-back text-white p-4 rounded">
                    <p className="mb-3" style={{ fontSize:13 }}><strong>{exam.desc}</strong></p>
                    <Link href={`/tests/${exam.slug}`} className="btn btn-light btn-sm">معرفی آزمون</Link>
                    <button className="btn btn-sm mt-2" onClick={() => toggleFlip(exam.id)} style={{ transform: 'rotateX(180deg)', transition: 'transform 0.6s ease' }}>
                      <TbArrowBackUpDouble size={32} color="#fff" />
                    </button>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
