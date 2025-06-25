import { FiPhone } from "react-icons/fi";
import { FaHourglassHalf } from "react-icons/fa";
import NavbarTop from "../../layout/Navbar/NavbarTop";
import Link from "next/link";

function Article() {
  const columns = [
    // ستون 1
    <>
      <p className="fst-italic text-secondary border-start border-3 ps-3 my-3 text-center">
        عوامل محیطی مثل مصرف سیگار یا الکل در بارداری، زایمان زودرس، قرار گرفتن
        در معرض سرب و استرس‌های خانوادگی می‌توانند احتمال ابتلا به ADHD را
        افزایش دهند.
      </p>
      <section id="section1" tabIndex={-1} className="text-end">
        <h6 style={{ fontWeight: "bold" }} className="mb-2">- مغز متفاوت، نه معیوب</h6>
        <p>
          در مغز افراد مبتلا به ADHD معمولاً تفاوت‌هایی دیده می‌شود: <br /> حجم
          کمتر برخی نواحی مغز <br /> رشد کندتر در بخش‌های مرتبط با تمرکز <br />
          اختلال در تعادل دوپامین و نوراپی‌نفری
        </p>
        <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">- دارو؛ شروعی برای تمرکز</h6>
        <p>
          دو دسته دارو برای کنترل ADHD وجود دارد:
          <br /> <strong>محرک‌ها:</strong> مثل ریتالین و آدرال، با افزایش تمرکز
          <br /> <strong>غیرمحرک‌ها:</strong> مثل استراترا یا گوانفاسین، مناسب
          در صورت عدم تحمل محرک‌ها
        </p>
      </section>
    </>,
    // ستون 2
    <section id="section1" tabIndex={-1} className="text-end">
      <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">- درمان رفتاری؛ یادگیری رفتار نو</h6>
      <p>
        رفتاردرمانی به کودکان و والدین کمک می‌کند با راهکارهایی مثل تقویت مثبت،
        ساختاردهی محیط کلاس و آموزش مهارت‌های سازمانی، بهتر با ADHD کنار بیایند.
      </p>
      <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">- CBT؛ مخصوص بزرگ‌ترها</h6>
      <p>
        درمان شناختی‌رفتاری (CBT) به افراد کمک می‌کند افکار منفی را شناسایی و
        رفتارهای مؤثرتر را جایگزین کنند—ویژه‌ی نوجوانان و بزرگسالان.
      </p>
      <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">- سبک زندگی سالم؛ فراتر از دارو </h6>
      <p>
        <strong> تغذیه مناسب:</strong> امگا ۳، سبزیجات و پروتئین بدون چربی
        <br />
        <strong> ورزش منظم: </strong> کمک به تمرکز و خلق بهتر <br />
        <strong> خواب باکیفیت:</strong> برنامه منظم خواب = کاهش علائم <br />
        <strong>مدیتیشن و یوگا: </strong> برای آرامش ذهن
      </p>
    </section>,
    // ستون 3
    <section id="section2" tabIndex={-1} className="text-end">
      <h6 style={{ fontWeight: "bold" }} className="mb-2">- زندگی با ADHD؛ سخت ولی شدنی</h6>
      <p>
        با حمایت درست، افراد مبتلا به ADHD می‌توانند در مدرسه، شغل و زندگی
        اجتماعی موفق باشند. بسیاری از آن‌ها با شناخت بهتر خود و کمک تخصصی، به
        موفقیت‌های بزرگی دست یافته‌اند.
      </p>
      <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2 pe-2">- حمایت؛ کلید موفقیت بلندمدت</h6>
      <p className="border-end border-3 pe-4">
        ADHD نیاز به درک چندجانبه دارد. با درمان، آموزش، حمایت و سبک زندگی سالم،
        می‌توان کیفیت زندگی را به‌طور چشمگیری افزایش داد. آینده درمان این
        اختلال، در مسیر شخصی‌سازی و درک بهتر فردی است.
      </p>
    </section>,
  ];

  return (
    <>
      {/* <NavbarTop /> */}

      <div className="container py-3">
        <h5 className="fw-bold mb-4">ADHD فقط ژنتیک نیست!</h5>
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