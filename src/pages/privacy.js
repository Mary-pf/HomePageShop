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
        <>
          <p>
            در مجموعه تست مغز، احترام به حریم خصوصی کاربران برای ما یک اصل مهم است. تلاش کرده‌ایم این سیاست را به شکلی روشن و خلاصه بیان کنیم تا با اطمینان خاطر از خدمات ما استفاده کنید.
          </p>
        </>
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
    {
      icon: <FiCreditCard />,
      title: "پرداخت‌ها و تراکنش‌های مالی",
      content: (
        <ul>
          <li>هنگام پرداخت یا افزایش اعتبار، تنها اطلاعاتی مانند شماره تراکنش و کد پیگیری در سامانه ذخیره می‌شود.</li>
          <li>کلیه پرداخت‌ها از طریق درگاه‌های بانکی رسمی انجام می‌گیرد.</li>
          <li><strong>مجموعه تست مغز</strong> به اطلاعات کارت بانکی شما دسترسی ندارد و فرآیند پرداخت کاملاً از طریق سامانه‌های بانکی انجام می‌شود.</li>
        </ul>
      ),
    },
    {
      icon: <FiSettings />,
      title: "کوکی‌ها و اطلاعات فنی",
      content: (
        <>
          <p>برای بهبود عملکرد سایت و تجربه کاربری، همانند بسیاری از وب‌سایت‌ها، از کوکی‌ها و IP کاربران استفاده می‌شود.</p>
          <ul>
            <li>این اطلاعات صرفاً جهت تحلیل فنی و ارتقاء کیفیت خدمات مورد استفاده قرار می‌گیرد.</li>
            <li>مجموعه با بهره‌گیری از پروتکل‌ها و زیرساخت‌های امن، از اطلاعات کاربران در برابر دسترسی‌های غیرمجاز محافظت می‌کند.</li>
          </ul>
          <p className="d-flex align-items-center gap-2 fw-semibold text-danger">
            <FiAlertTriangle size={20} /> در صورت سوءاستفاده، مسئولیت متوجه فرد متخلف خواهد بود و مجموعه تست مغز حق پیگیری قانونی را برای خود محفوظ می‌داند.
          </p>
        </>
      ),
    },
    {
      title: "ارسال پیام‌های اطلاع‌رسانی",
      content: (
        <p>
          اگر درباره سیاست‌های حریم خصوصی ما سوالی دارید، لطفاً از طریق فرم تماس با ما در ارتباط باشید.
        </p>
      ),
    },
    {
      title: "ویرایش اطلاعات حساب کاربری",
      content: (
        <p>
          شما در هر زمان می‌توانید اطلاعات شخصی خود را از طریق پشتیبانی آنلاین سایت ویرایش یا به‌روزرسانی کنید. این اطلاعات شامل تمامی مواردی است که هنگام ثبت‌نام یا استفاده از خدمات وارد کرده‌اید.
        </p>
      ),
    },
    {
      title: "دسترسی کارکنان به اطلاعات",
      content: (
        <p>
          دسترسی کارکنان به اطلاعات کاربران بر اساس سطح دسترسی مشخص و متناسب با وظایف آنان تعریف شده است. فقط افرادی که مسئولیت مشخصی دارند به بخشی از اطلاعات کاربران دسترسی خواهند داشت.
        </p>
      ),
    },
    {
      title: "مسئولیت کاربران در حفظ امنیت",
      content: (
        <>
          <ul>
            <li>حفظ و نگهداری نام کاربری و رمز عبور بر عهده کاربران است.</li>
            <li>کاربران نباید اطلاعات ورود خود را در اختیار دیگران قرار دهند.</li>
            <li>در صورتی که شماره همراه خود را به فرد دیگری واگذار کرده‌اید، لازم است آن را در پروفایل خود به‌روزرسانی کنید.</li>
          </ul>
          <p className="fw-semibold mt-2">
            📌 مسئولیت هرگونه خسارت ناشی از عدم رعایت این موارد بر عهده کاربر خواهد بود و مجموعه تست مغز مسئولیتی در این زمینه نخواهد داشت.
          </p>
        </>
      ),
    },
    {
      title: "محرمانگی و ارائه اطلاعات به مراجع قانونی",
      content: (
        <>
          <ul>
            <li>اطلاعات کاربران تحت هیچ شرایطی بدون رضایت آن‌ها به اشخاص یا سازمان‌های ثالث ارائه نخواهد شد.</li>
            <li>تنها در صورت وجود حکم رسمی از مراجع قضایی یا الزام قانونی، این اطلاعات در اختیار مراجع ذی‌صلاح قرار می‌گیرد.</li>
            <li>در این موارد، مسئولیتی بابت جبران خسارت متوجه مجموعه نخواهد بود.</li>
          </ul>
        </>
      ),
    },
    {
      title: "هدف ما چیست؟",
      content: (
        <p>
          هدف ما در تست مغز این است که محیطی امن، ساده و قابل اعتماد برای کاربران فراهم کنیم. تمام تلاش مجموعه در راستای حفظ حریم خصوصی، امنیت اطلاعات و ارائه‌ی تجربه‌ای حرفه‌ای و مطمئن برای شماست.
        </p>
      ),
    },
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
        {/* <link
          href="https://cdn.jsdelivr.net/gh/rastikerdar/vazir-font@v30.1.0/dist/font-face.css"
          rel="stylesheet"
        /> */}
      </Head>

      <main
        dir="rtl"
        className="container my-5 px-3 px-md-5"
        style={{
          // fontFamily: "'Vazir', Tahoma, sans-serif",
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
                color: "#444",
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
              <div style={{ fontSize: "1rem", color: "#555" }}>{content}</div>
            </section>
          ))}
        </div>
      </main>

      <style jsx>{`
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
