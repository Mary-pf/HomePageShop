import { FiPhone } from "react-icons/fi";
import { FaHourglassHalf } from "react-icons/fa";
import NavbarTop from "../../layout/Navbar/NavbarTop";
import Link from "next/link";

function Article() {
  const columns = [
    // ستون 1
    <>
      <p className="fst-italic text-secondary border-start border-3 ps-3 my-3 text-center">
        افسردگی یک اختلال روانی شایع و جدی است که روی احساس، فکر و عملکرد فرد
        تأثیر منفی می‌گذارد. طبق آمار ۲۰۲۳، حدود ۲۹٪ از بزرگسالان در طول زندگی
        خود افسردگی را تجربه کرده‌اند.
      </p>
      <section id="section1" tabIndex={-1} className="text-end">
        <h6 style={{ fontWeight: "bold" }} className="mb-2">- نشانه‌های افسردگی را بشناسید</h6>
        <p>
          علائم اختلال خلقی ممکن است شامل احساس غم یا ناامیدی، بی‌انگیزگی، تغییر
          در خواب و اشتها، خستگی، احساس بی‌ارزشی، دشواری تمرکز و گاه افکار
          خودکشی باشند. اگر این نشانه‌ها بیش از دو هفته طول بکشند و بر زندگی
          روزمره تأثیر بگذارند، مشاوره با متخصص ضروری است.
        </p>
      <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">- افسردگی قابل درمان است</h6>
      </section>
    </>,
    // ستون 2
    <section id="section1" tabIndex={-1} className="text-end">
      <p>
        بیش از ۷۰٪ از افراد به درمان پاسخ مثبت می‌دهند. روش‌های درمانی شامل:
        <br className="mb-2" />
        <strong> ۱. دارودرمانی</strong> داروهای ضد افسردگی معمولاً طی ۲ تا ۳ ماه
        اثر می‌کنند. اگر پاسخ مطلوبی حاصل نشود، ممکن است تغییراتی در دارو یا دوز
        آن اعمال شود.
        <br />
        <strong> ۲. روان‌درمانی (CBT)</strong> درمان شناختی رفتاری یکی از
        مؤثرترین روش‌های درمان افسردگی است که به اصلاح افکار منفی کمک می‌کند.
        <strong> ۳. درمان با شوک الکتریکی (ECT)</strong> در موارد شدید و مقاوم
        به درمان‌های دیگر، از ECT استفاده می‌شود که تحت نظر تیم متخصص انجام
        می‌شود. <br />
      </p>

        <h6 style={{ fontWeight: "bold" }} className="my-2">- چرا دچار افسردگی می‌شویم؟</h6>
      <p>
        عوامل متعددی می‌توانند باعث افسردگی شوند:
        <br />
        </p>
    </section>,
    // ستون 3
    <section id="section2" tabIndex={-1} className="text-end">
    <p>
        زیست‌شناسی: عدم تعادل در مواد شیمیایی مغز
        <br />
        ژنتیک: سابقه خانوادگی
        <br />
        شخصیت: اعتماد به‌نفس پایین یا بدبینی
        <br />
        محیط: تجربه خشونت، بی‌توجهی، فقر یا سوء استفاده
      </p>
      <h6 style={{ fontWeight: "bold" }} className="my-2 pe-2">- مراقبت‌های فردی در کنار درمان</h6>
      <p className="border-end border-3 pe-4">
        چند اقدام ساده اما مؤثر: <br />
        ورزش منظم
        <br /> خواب کافی
        <br /> تغذیه سالم
        <br />
        پرهیز از الکل
        <br />
        حمایت اجتماعی و حرف زدن با افراد مورد اعتماد
      </p>
    </section>,
  ];

  return (
    <>
      {/* <NavbarTop /> */}

      <div className="container py-3">
        <h5 className="fw-bold mb-4">
          افسردگی زیر ذره‌بین: از نشانه‌ها تا نجات
        </h5>
        <div className="row pt-3">
          {columns.map((content, i) => (
            <div className="col-md-4" key={i}>
              {content}
            </div>
          ))}
        </div>
        <div className="d-flex justify-content-between align-items-center px-3 text-center mt-3">
          <p>تاریخ انتشار : ... </p>
            <a
              href="https://www.braintest.ir"
              className="site-link  text-decoration-none"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.braintest.ir
            </a>
          </div>
      </div>
    </>
  );
}

export default Article;