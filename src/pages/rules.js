// pages/rules.js
import React, { useEffect, useState } from "react";
import Head from "next/head";
import {
  FaLock,
  FaUserCheck,
  FaCreditCard,
  FaCalendarTimes,
  FaClock,
  FaSmile,
  FaExclamationTriangle,
  FaFileInvoiceDollar,
} from "react-icons/fa";

export default function Rules() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    setLoaded(true);
  }, []);

  const sections = [
    {
      icon: <FaLock />,
      title: "حفظ حریم خصوصی و اطلاعات شخصی",
      content:
        "پلتفرم تست مغز و روانشناس متعهد به حفظ اطلاعات شخصی، پرسش‌نامه‌ها، یادداشت‌های درمانی و کلیه اطلاعات ثبت‌شده در پروفایل شما هستند. این اطلاعات تنها با رضایت شما و در چارچوب قوانین مورد استفاده قرار می‌گیرند.",
    },
    {
      icon: <FaUserCheck />,
      title: "روند انتخاب روانشناس",
      content: (
        <>
          شما می‌توانید:
          <ul>
            <li>
              با ثبت یک درخواست مشاوره، منتظر پاسخ حداکثر ۵ روانشناس باشید و سپس از میان آنان انتخاب کنید.
            </li>
            <li>
              یا مستقیماً برای حداکثر ۱۵ روانشناس درخواست همکاری ارسال نمایید.
            </li>
          </ul>
          مسئولیت انتخاب نهایی روانشناس با شماست. لطفاً با دقت تصمیم
          بگیرید.
        </>
      ),
    },
    {
      icon: <FaCreditCard />,
      title: "پرداخت و رزرو نهایی",
      content:
        "جلسه مشاوره تنها زمانی نهایی و ثبت می‌شود که پرداخت هزینه از طریق سایت تست مغز انجام شده باشد. در صورت عدم پرداخت، جلسه رزرو نخواهد شد و روانشناس می‌تواند نوبت را به سایر مراجعان اختصاص دهد.",
    },
    {
      icon: <FaCalendarTimes />,
      title: "قوانین لغو جلسه از سوی مراجع",
      content: (
        <>
          در صورت لغو پس از پرداخت، بازگشت وجه طبق جدول زیر است:
          <table
            className="table table-bordered mt-3 mx-auto"
            style={{ maxWidth: "360px" }}
          >
            <thead className="table-primary">
              <tr>
                <th>زمان لغو پس از پرداخت</th>
                <th>میزان بازگشت وجه</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>تا ۳ ساعت</td>
                <td>۷۰٪</td>
              </tr>
              <tr>
                <td>تا ۸ ساعت</td>
                <td>۵۰٪</td>
              </tr>
              <tr>
                <td>بیش از ۲۴ ساعت</td>
                <td>بدون بازگشت وجه</td>
              </tr>
            </tbody>
          </table>
          لغو جلسه تنها با هماهنگی و رضایت روانشناس امکان‌پذیر است.
        </>
      ),
    },
    {
      icon: <FaClock />,
      title: "تاخیر یا عدم حضور در جلسه",
      content: (
        <ul>
          <li>تأخیر شما منجر به کاهش زمان جلسه نخواهد شد و هزینه کامل پرداخت می‌شود.</li>
          <li>در صورت ادامه جلسه توسط روانشناس با زمان اضافه، هزینه اضافی پرداخت می‌شود.</li>
          <li>عدم حضور بدون اطلاع، وجه برگشت داده نمی‌شود و جلسه جبران نمی‌شود.</li>
          <li>تکرار موارد بالا ممکن است منجر به مسدودسازی حساب شما شود.</li>
        </ul>
      ),
    },
    {
      icon: <FaSmile />,
      title: "رضایت‌سنجی و ارزیابی روانشناس",
      content:
        "پس از هر جلسه، ثبت نظر الزامی است و بدون آن امکان رزرو جلسه بعدی وجود ندارد. این نظرسنجی به ارتقای کیفیت خدمات کمک می‌کند.",
    },
    {
      icon: <FaExclamationTriangle />,
      title: "بررسی نارضایتی از روند درمان",
      content: (
        <ul>
          <li>می‌توانید نارضایتی را به تیم پشتیبانی اعلام کنید.</li>
          <li>جلسه ارزیابی مستقل با هزینه برگزار می‌شود.</li>
          <li>
            در صورت کوتاهی روانشناس، ۳۰٪ هزینه برگشت داده می‌شود و گزارش تخلف ارسال می‌گردد.
          </li>
          <li>در صورت گزارش نادرست، هزینه بازگشت داده نمی‌شود.</li>
          <li>ثبت ۵ گزارش اشتباه منجر به مسدودسازی شما می‌شود.</li>
        </ul>
      ),
    },
    {
      icon: <FaFileInvoiceDollar />,
      title: "هزینه تست‌های روان‌شناسی",
      content:
        "هزینه تست‌ها نباید بالاتر از سقف تعیین‌شده سایت باشد. دریافت بیشتر تخلف محسوب می‌شود.",
    },
  ];

  return (
    <>
      <Head>
        <title>قوانین و مقررات - پلتفرم تست مغز</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.rtl.min.css"
          rel="stylesheet"
        />
        <link
          href="https://cdn.jsdelivr.net/gh/rastikerdar/vazir-font@v30.1.0/dist/font-face.css"
          rel="stylesheet"
        />
      </Head>

      <main
        dir="rtl"
        className="container my-5 px-md-5 px-3 font-vazir"
        style={{ background: "#f0f4f8", minHeight: "100vh", paddingBottom: "3rem" }}
      >
        <h1
          className="text-center mb-5 fw-bold text-primary display-5 pt-4"
          style={{ letterSpacing: "0.04em", fontFamily: "Vazir, Tahoma, sans-serif" }}
        >
          قرارداد درمانی ویژه مراجعین پلتفرم تست مغز
        </h1>

        <p
          className="text-center lead mb-5 text-secondary mx-auto"
          style={{ maxWidth: 720, lineHeight: 1.7, fontFamily: "Vazir, Tahoma, sans-serif" }}
        >
          مراجع گرامی،
          <br />
          به‌منظور حفظ حقوق شما، ارتقای کیفیت جلسات درمانی، و ایجاد همکاری شفاف بین شما، روانشناس و
          پلتفرم «تست مغز»، لطفاً موارد زیر را با دقت مطالعه کرده و در صورت پذیرش کامل، درخواست
          مشاوره دهید.
        </p>

        {/* ردیف اول کارت‌ها (بجز دو ردیف آخر) */}
        <div className="row g-4">
          {sections.slice(0, sections.length - 2).map(({ icon, title, content }, i) => (
            <section key={i} className="col-12 col-md-6 col-xl-4">
              <div className="card glass-card shadow-lg h-100 p-4 border-0">
                <div
                  className="d-flex align-items-center mb-3"
                  style={{ fontSize: "1.8rem" }}
                >
                  <div
                    className="icon-bg rounded-circle d-flex justify-content-center align-items-center me-3"
                    style={{ color: "#0B3D91" }}
                  >
                    {icon}
                  </div>
                  <h5
                    className="mb-0 fw-bold"
                    style={{ letterSpacing: "0.02em", color: "#0B3D91", fontFamily: "Vazir, Tahoma, sans-serif" }}
                  >
                    {title}
                  </h5>
                </div>
                <div
                  className="text-dark"
                  style={{ lineHeight: 1.6, fontSize: "1rem", fontFamily: "Vazir, Tahoma, sans-serif" }}
                >
                  {content}
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* دو ردیف آخر وسط‌چین و رنگ سورمه‌ای */}
        <div className="row justify-content-center mt-5">
          {sections.slice(-2).map(({ icon, title, content }, i) => (
            <section
              key={i}
              className="col-12 col-md-6 col-xl-4 d-flex justify-content-center"
            >
              <div
                className="card glass-card shadow-lg h-100 p-4 border-0"
                style={{ maxWidth: "450px" }}
              >
                <div
                  className="d-flex align-items-center mb-3"
                  style={{ fontSize: "1.8rem" }}
                >
                  <div
                    className="icon-bg rounded-circle d-flex justify-content-center align-items-center me-3"
                    style={{ color: "#0B3D91" }}
                  >
                    {icon}
                  </div>
                  <h5
                    className="mb-0 fw-bold"
                    style={{ letterSpacing: "0.02em", color: "#0B3D91", fontFamily: "Vazir, Tahoma, sans-serif" }}
                  >
                    {title}
                  </h5>
                </div>
                <div
                  className="text-dark"
                  style={{ lineHeight: 1.6, fontSize: "1rem", fontFamily: "Vazir, Tahoma, sans-serif" }}
                >
                  {content}
                </div>
              </div>
            </section>
          ))}
        </div>
      </main>

      <style jsx>{`
        .font-vazir {
          font-family: "Vazir", Tahoma, sans-serif;
        }
        .glass-card {
          background: rgba(255 255 255 / 0.6);
          backdrop-filter: saturate(180%) blur(10px);
          border-radius: 15px !important;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          cursor: default;
        }
        .glass-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
        }
        .icon-bg {
          width: 42px;
          height: 42px;
          background: rgba(11, 61, 145, 0.15);
          font-size: 1.4rem;
          color: #0b3d91;
        }
        ul {
          padding-inline-start: 1.3rem;
          margin-top: 0.5rem;
        }
        table {
          direction: rtl;
          text-align: center;
          border-radius: 12px;
          overflow: hidden;
        }
        @media (max-width: 991.98px) {
          main {
            padding-left: 1rem !important;
            padding-right: 1rem !important;
          }
        }
        @media (max-width: 575.98px) {
          h1 {
            font-size: 1.8rem !important;
          }
          .icon-bg {
            width: 36px;
            height: 36px;
            font-size: 1.2rem;
          }
        }
      `}</style>
    </>
  );
}
