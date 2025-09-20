/* ---------------------------------------
   File: app/(whatever)/VIP.jsx   (Next 13+)
   «use client» الزامى است چون از هوک‌هاى
   حالت و useRouter استفاده مى‌کنیم
----------------------------------------*/
"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { FaCrown, FaLightbulb } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import "@/app/globals.css";
import { TbArrowBackUpDouble } from "react-icons/tb";
import { useRouter } from "next/navigation";
import { AiFillHome } from "react-icons/ai";
import { useLoading } from "@/context/LoadingContext";
import axios from "axios";

/* ----- پلن‌هاى پیش‌فرض وقتى هنوز از سرور چیزى نگرفتیم ----- */
const defaultPlans = [
  {
    title: "رایگان (بدون اشتراک)",
    price: "مدت بسته: نامحدود",
    image: "/images/free.jpg",
    features: [
      "مدل زئوس: بله",
      "مدل افلاطون: -",
      "حالت‌های خاص: - ",
      "قیمت آزمون‌ها: 80` 210` 500 هزار تومان",
      "قیمت آزمون‌ها: 2500000 تومان",
      "مبلغ پرداختی: رایگان",
      "شارژ فوق‌العاده: رایگان",
    ],
    highlight: false,
  },
  {
    title: "بسته خاکی",
    price: "90 روز",
    image: "/images/soil-logo.png",
    features: [
      "مدل زئوس: بله",
      "مدل افلاطون: -",
      "حالت‌های خاص: - ",
      "قیمت آزمون‌ها: 9 `12 `15 هزار تومان",
      "قیمت آزمون‌ها: 250000 تومان",
      "مبلغ پرداختی: 649000 تومان",
      "شارژ فوق‌العاده: 685000 تومان",
    ],
    backImage: "/images/1002833257.jpg",
    highlight: true,
  },
  {
    title: "بسته آبی",
    price: "90 روز",
    image: "/images/water-logo.png",
    features: [
      "مدل زئوس: -",
      "مدل افلاطون: بله",
      "حالت‌های خاص: - ",
      "قیمت آزمون‌ها: 9 `12 `15 هزار تومان",
      "قیمت آزمون‌ها: 250000 تومان",
      "مبلغ پرداختی: 849000 تومان",
      "شارژ فوق‌العاده: 900000 تومان",
    ],
    backImage: "/images/1002833259.jpg",
    highlight: false,
  },
  {
    title: "بسته فیروزه‌ای",
    price: "180 روز",
    image: "/images/turquoise-logo.png",
    features: [
      "مدل زئوس: بله",
      "مدل افلاطون: بله",
      "حالت‌های خاص: بله ",
      "قیمت آزمون‌ها: 9 `12 `15 هزار تومان",
      "قیمت آزمون‌ها: 250000 تومان",
      "مبلغ پرداختی: 1000000 تومان",
      "شارژ فوق‌العاده: 1100000 تومان",
    ],
    backImage: "/images/1002833258.jpg",
    highlight: true,
  },
  {
    title: "بسته یشمی",
    price: "180 روز",
    image: "/images/jade-logo.png",
    features: [
      "مدل زئوس: بله",
      "مدل افلاطون: بله",
      "حالت‌های خاص: بله ",
      "قیمت آزمون‌ها: 9 `12 `15 هزار تومان",
      "قیمت آزمون‌ها: 250000 تومان",
      "مبلغ پرداختی: 2500000 تومان",
      "شارژ فوق‌العاده: 2690000 تومان",
    ],
    backImage: "/images/1002833263.jpg",
    highlight: false,
  },
  {
    title: "بسته یاقوتی",
    price: "180 روز",
    image: "/images/ruby-logo.png",
    features: [
      "مدل زئوس: بله",
      "مدل افلاطون: بله",
      "حالت‌های خاص: بله ",
      "قیمت آزمون‌ها: 9 `12 `15 هزار تومان",
      "قیمت آزمون‌ها: 250000 تومان",
      "مبلغ پرداختی: 5000000 تومان",
      "شارژ فوق‌العاده: 5460000 تومان",
    ],
    backImage: "/images/1002833265.jpg",
    highlight: true,
  },
  {
    title: "بسته کربنی",
    price: "365 روز",
    image: "/images/carbon-logo.png",
    features: [
      "مدل زئوس: بله",
      "مدل افلاطون: بله",
      "حالت‌های خاص: بله ",
      "قیمت آزمون‌ها: 9 `12 `15 هزار تومان",
      "قیمت آزمون‌ها: 250000 تومان",
      "مبلغ پرداختی: 7000000 تومان",
      "شارژ فوق‌العاده: 7700000 تومان",
    ],
    backImage: "/images/1002833261.jpg",
    highlight: false,
  },
  {
    title: "بسته چرمی",
    price: "365 روز",
    image: "/images/leather-logo.png",
    features: [
      "مدل زئوس: بله",
      "مدل افلاطون: بله",
      "حالت‌های خاص: بله ",
      "قیمت آزمون‌ها: 9 `12 `15 هزار تومان",
      "قیمت آزمون‌ها: 250000 تومان",
      "مبلغ پرداختی: 17000000 تومان",
      "شارژ فوق‌العاده: 19600000 تومان",
    ],
    backImage: "/images/1002833264.jpg",
    highlight: true,
  },
  {
    title: "بسته برنزی",
    price: "365 روز",
    image: "/images/bronze-logo.png",
    features: [
      "مدل زئوس: بله",
      "مدل افلاطون: بله",
      "حالت‌های خاص: بله ",
      "قیمت آزمون‌ها: 9 `12 `15 هزار تومان",
      "قیمت آزمون‌ها: 250000 تومان",
      "مبلغ پرداختی: 35000000 تومان",
      "شارژ فوق‌العاده: 42500000 تومان",
    ],
    backImage: "/images/1002833260.jpg",
    highlight: false,
  },
  {
    title: "بسته نقره‌ای",
    price: "365 روز",
    image: "/images/silver-logo.png",
    features: [
      "مدل زئوس: بله",
      "مدل افلاطون: بله",
      "حالت‌های خاص: بله ",
      "قیمت آزمون‌ها: 9 `12 `15 هزار تومان",
      "قیمت آزمون‌ها: 250000 تومان",
      "مبلغ پرداختی: 75000000 تومان",
      "شارژ فوق‌العاده: 10700000 تومان",
    ],
    backImage: "/images/1002833256.jpg",
    highlight: true,
  },
  {
    title: "بسته طلایی",
    price: "365 روز",
    image: "/images/gold-logo.png",
    features: [
      "مدل زئوس: بله",
      "مدل افلاطون: بله",
      "حالت‌های خاص: بله ",
      "قیمت آزمون‌ها: 9` 12` 15 هزار تومان",
      "قیمت آزمون‌ها: 250000 تومان",
      "مبلغ پرداختی: 215000000 تومان",
      "شارژ فوق‌العاده: 400000000 تومان",
    ],
    backImage: "/images/1002833262.jpg",
    highlight: false,
  },
];

/* ----- توابع کمکی براى تبدیل اعداد ----- */
const toPersianNumber = (input = "") => {
  const persianDigits = "۰۱۲۳۴۵۶۷۸۹";

  return input.toString().replace(/\d[\d,]*/g, (match) => {
    const rawNumber = match.replace(/,/g, "");
    if (isNaN(rawNumber)) return match;

    const formatted = Number(rawNumber).toLocaleString("en-US");

    return formatted.replace(/\d/g, (d) => persianDigits[d]);
  });
};

const toPersianDigits = (num = "") =>
  num.toString().replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);

/* ------------------------------------------------------------------ */
/*                              Component                             */
/* ------------------------------------------------------------------ */
const VIP = () => {
  const router = useRouter();
  const { showLoader, hideLoader } = useLoading();

  const [flippedCards, setFlippedCards] = useState({});
  const [vipPlans, setVipPlans] = useState(defaultPlans);

  const toggleFlip = (index) =>
    setFlippedCards((prev) => ({ ...prev, [index]: !prev[index] }));

  /* ---------- گرفتن قیمت‌ها از API ---------- */
  useEffect(() => {
    const fetchPrices = async () => {
      try {
        showLoader("در حال بارگذاری بسته‌های VIP...");

        const { data } = await axios.get(
          "https://api.braintest.ir/v1/public/products/"
        );

        let apiVips =
          data?.products?.vips ||
          data?.vips ||
          data?.data ||
          (Array.isArray(data) ? data : []);

        /* ساخت map (کلید → قیمت) */
        const priceMap = new Map();

        apiVips.forEach((item) => {
          const price = +item?.price;
          if (!price) return;

          [
            item.slug,
            item.title,
            item.id,
            item.handler_data?.id?.toString(),
            item.title?.replace(
              /\s*KATEX_INLINE_OPEN.*?KATEX_INLINE_CLOSE\s*/g,
              ""
            ),
          ]
            .filter(Boolean)
            .map((k) => k.toLowerCase())
            .forEach((k) => priceMap.set(k, price));
        });

        /* آپدیت لیست پلن‌ها با قیمت سرور */
        setVipPlans((prev) =>
          prev.map((plan) => {
            const keys = [plan.title, plan.slug]
              .filter(Boolean)
              .map((k) => k.toLowerCase());

            let apiPrice;
            for (const k of keys) {
              if (priceMap.has(k)) {
                apiPrice = priceMap.get(k);
                console.log(`✅ قیمت پیدا شد برای ${plan.title}: ${apiPrice}`);
                break;
              }
            }

            if (!apiPrice) return plan;

            return {
              ...plan,
              serverPrice: apiPrice, // ⭐️ قیمت معتبر از سرور
              /* جمله‌ی مبلغ پرداختی را نیز جایگزین می‌کنیم */
              features: plan.features.map((f) =>
                f.startsWith("مبلغ پرداختی")
                  ? `مبلغ پرداختی: ${apiPrice} تومان`
                  : f
              ),
            };
          })
        );
      } catch (err) {
        console.error("❌ خطا در دریافت قیمت‌ها:", err);
      } finally {
        hideLoader();
      }
    };

    fetchPrices();
  }, [showLoader, hideLoader]);

  /* ---------------- رندر ---------------- */
  return (
    <div className="container my-5" dir="rtl">
      {/* دکمهٔ خانه */}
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

      <h4 className="text-center mb-4">
        <FaCrown className="mx-2" style={{ color: "#d9aa00", fontSize: "1.8rem" }} />
        بسته‌های VIP
      </h4>
      <p className="mb-4">
        - با خرید اشتراک VIP علاوه بر شارژ فوق‌العاده و دسترسی به تمام امکانات،
        از تخفیف استثنائی محصولات ما بهره‌مند خواهید شد!
      </p>

      <div className="row justify-content-center custom-mobile-margin">
        {vipPlans.map((plan, index) => {
          const isFlipped = flippedCards[index] || false;
          const priceText = plan.serverPrice
            ? toPersianDigits(Number(plan.serverPrice).toLocaleString("en-US"))
            : null;

          return (
            <div className="col-md-4 mb-4" key={index}>
              <div className="flip-card-container">
                <div className={`flip-card ml-md-4 ${isFlipped ? "flipped" : ""}`}>
                  {/* ----------- جلو کارت ----------- */}
                  <div
                    className={`card h-100 shadow-sm ${
                      plan.highlight ? "border-custom border-2" : "bg-custom"
                    }`}
                  >
                    <div className="card-body text-center">
                      {plan.image && (
                        <img
                          loading="lazy"
                          src={plan.image}
                          alt={plan.title}
                          className="mb-3 rounded-circle"
                          style={{
                            width: "80px",
                            height: "80px",
                            objectFit: "cover",
                          }}
                        />
                      )}

                      <h5 className="card-title">{plan.title}</h5>
                      <h6 className="card-subtitle mb-2 text-muted">
                        {toPersianNumber(plan.price)}
                      </h6>

                      <ul className="list-group list-group-flush my-3">
                        {plan.features.map((f, i) => (
                          <li className="list-group-item" key={i}>
                            {toPersianNumber(f)}
                          </li>
                        ))}
                      </ul>

                      {/* قیمت از سرور (به جز پلن رایگان که فیلد خالى است) */}
                      {priceText && (
                        <p className="card-text fw-bold small">
                          قیمت: {priceText} تومان
                        </p>
                      )}

                      {/* دکمهٔ راهنما */}
                      {index !== 0 && (
                        <div className="d-flex justify-content-center">
                          <button
                            className="btn btn-sm btn-light ms-1 mt-1 d-flex align-items-center gap-1"
                            onClick={() => toggleFlip(index)}
                            style={{
                              borderRadius: "12px",
                              color: "#f39c12",
                              fontWeight: "bold",
                            }}
                          >
                            <FaLightbulb style={{ fontSize: "16px" }} />
                            راهنما
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* ----------- پشت کارت ----------- */}
                  <div
                    className="flip-card-back text-dark pt-5 rounded text-center"
                    style={{ backgroundColor: "#fff" }}
                  >
                    {plan.backImage && (
                      <img
                        loading="lazy"
                        src={plan.backImage}
                        alt="راهنما"
                        className="mb-3"
                        style={{
                          width: "100%",
                          height: "auto",
                          objectFit: "cover",
                          borderRadius: "8px",
                        }}
                      />
                    )}

                    <button
                      className="btn btn-sm mt-2 d-block mx-auto"
                      onClick={() => toggleFlip(index)}
                      style={{
                        backgroundColor: "#6c757d",
                        borderRadius: "8px",
                        color: "white",
                        border: "none",
                      }}
                    >
                      <TbArrowBackUpDouble size={24} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default VIP;