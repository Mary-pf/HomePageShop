import Head from "next/head";
import { HiShieldCheck } from "react-icons/hi";
import { MdOutlinePushPin } from "react-icons/md";
import { FiCreditCard, FiSettings, FiAlertTriangle } from "react-icons/fi";

export default function Privacy() {
  const sections = [
    {
      icon: <HiShieldCheck />,
      title: "سیاست حفظ حریم خصوصی – مجموعه تست مغز",
      content: (
        <p>
          در مجموعه تست مغز، احترام به حریم خصوصی کاربران برای ما یک اصل مهم است. تلاش کرده‌ایم این سیاست را به شکلی روشن و خلاصه بیان کنیم تا با اطمینان خاطر از خدمات ما استفاده کنید.
        </p>
      ),
    },
    {
      icon: <MdOutlinePushPin />,
      title: "اطلاعاتی که جمع‌آوری می‌کنیم",
      content: (
        <>
          <p>
            برای استفاده از خدمات سایت، ایجاد حساب کاربری، ثبت سفارش یا استفاده از برخی امکانات، ممکن است اطلاعات زیر از شما درخواست شود:
          </p>
          <ul>
            <li>نام و نام خانوادگی</li>
            <li>شماره تماس</li>
            <li>کد ملی</li>
            <li>آدرس</li>
            <li>اطلاعات مربوط به پرداخت‌ها و تراکنش‌ها</li>
          </ul>
          <p>
            شماره تماس‌هایی که در پروفایل خود ثبت می‌کنید، به‌عنوان راه ارتباطی رسمی با شما در نظر گرفته می‌شوند و کلیه اطلاع‌رسانی‌ها از همین طریق انجام خواهد شد.
          </p>
        </>
      ),
    },
    // بقیه بخش‌ها به همان صورت...
  ];

  return (
    <>
      <Head>
        <title>سیاست حریم خصوصی</title>
        <meta
          name="description"
          content="قوانین و سیاست‌های مربوط به حفظ حریم شخصی کاربران سایت شما"
        />
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.rtl.min.css"
          rel="stylesheet"
        />
      </Head>

      <main
        dir="rtl"
        className="container my-5 px-3 px-md-5"
        style={{
          color: "#333",
          background: "#f9fbfd",
          minHeight: "100vh",
        }}
      >
        <h1
          className="text-center fw-bold mb-5"
          style={{ fontSize: "2.6rem", color: "#0B3D91", letterSpacing: "0.04em" }}
        >
          سیاست حفظ حریم خصوصی
        </h1>

        <div className="row g-4 justify-content-center">
          {sections.map(({ icon, title, content }, i) => (
            <section
              key={i}
              className="col-12 col-md-10 col-lg-8"
              style={{
                backgroundColor: "#fff",
                borderRadius: "12px",
                boxShadow: "0 4px 14px rgb(0 0 0 / 0.1)",
                borderRight: `6px solid #0B3D91`,
                padding: "1.6rem 2rem",
                color: "#555",
                lineHeight: 1.6,
              }}
            >
              <div
                className="d-flex align-items-center mb-3"
                style={{ color: "#0B3D91", fontSize: "1.3rem" }}
              >
                {icon && (
                  <span
                    className="me-3 d-flex justify-content-center align-items-center"
                    style={{
                      width: "36px",
                      height: "36px",
                      backgroundColor: "#0B3D91" + "33",
                      borderRadius: "50%",
                      color: "#0B3D91",
                      fontSize: "1.6rem",
                    }}
                  >
                    {icon}
                  </span>
                )}
                <h4 className="mb-0 fw-semibold" style={{ letterSpacing: "0.02em" }}>
                  {title}
                </h4>
              </div>
              <div style={{ fontSize: "1rem" }}>{content}</div>
            </section>
          ))}
        </div>
      </main>

      <style jsx>{`
        /* فونت Lalezar برای عناوین */
        @font-face {
          font-family: "Lalezar";
          src: 
            url("/fonts/Lalezar-Regular.ttf") format("truetype"),
            url("/fonts/Lalezar-Regular.woff") format("woff"),
            url("/fonts/Lalezar-Regular.woff2") format("woff2");
          font-weight: normal;
          font-style: normal;
          font-display: swap;
        }

        /* فونت Gandom برای متن‌ها */
        @font-face {
          font-family: "Gandom";
          src: 
            url("/fonts/Gandom.ttf") format("truetype"),
            url("/fonts/Gandom.woff") format("woff"),
            url("/fonts/Gandom.woff2") format("woff2");
          font-weight: normal;
          font-style: normal;
          font-display: swap;
        }

        main {
          font-family: "Gandom", sans-serif;
        }

        h1, h2, h3, h4, h5, h6, strong, b, .title {
          font-family: "Lalezar", sans-serif;
        }

        ul {
          padding-inline-start: 1.3rem;
          margin-top: 0.5rem;
        }

        li {
          margin-bottom: 0.3rem;
        }

        @media (max-width: 768px) {
          main {
            padding: 1rem;
          }
          h1 {
            font-size: 2rem !important;
          }
          section {
            padding: 1rem !important;
          }
        }
      `}</style>
    </>
  );
}
