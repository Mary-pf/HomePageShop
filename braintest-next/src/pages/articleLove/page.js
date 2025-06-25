import { FiPhone } from "react-icons/fi";
import { FaHourglassHalf } from "react-icons/fa";
import NavbarTop from "../../layout/Navbar/NavbarTop";
import Link from "next/link";

function Article() {
  const columns = [
    // ستون 1
    <>
      <p className="fst-italic text-secondary border-start border-3 ps-3 my-3 text-end">
        عشق فقط یک احساس شاعرانه یا تجربه‌ای عاشقانه نیست، بلکه پدیده‌ای
        روانشناختی است با تأثیرات عمیق بر سلامت روان و کیفیت زندگی. نظریه‌ها و
        دیدگاه‌های مختلف روانشناسی، عشق را از زوایای زیستی، رفتاری و شناختی
        بررسی کرده‌اند.
      </p>
      <section id="section1" tabIndex={-1} className="text-end ps-4">
        <h6 style={{ fontWeight: "bold" }} className="mb-2">
          - عشق در مغز: نگاهی به رویکرد زیستی
        </h6>
        <p>
          هورمون‌هایی مثل اکسیتوسین (هورمون عشق)، دوپامین و سروتونین نقش کلیدی
          در تجربه عشق دارند: <br />
          <strong> اکسیتوسین </strong> احساس نزدیکی و پیوند را تقویت می‌کند.
          <br />
          <strong> دوپامین</strong> با فعال‌سازی مراکز پاداش ، عشق را به
          تجربه‌ای لذت‌بخش تبدیل می‌کند. <br /> <strong>سروتونین</strong> به
          تعادل عاطفی در رابطه کمک می‌کند.
        </p>

        <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">- عشق آموختنی است: دیدگاه رفتاری</h6>
      <p>
        در این دیدگاه، عشق نتیجه پاداش‌ها و تقویت‌های رفتاری مثبت در یک رابطه
        است. محبت، توجه، و رفتارهای حمایتی باعث شکل‌گیری و پایداری عشق می‌شوند.
        به بیان ساده‌تر، عشق را می‌توان یاد گرفت و پرورش داد.
      </p>
      </section>
    </>,
    // ستون 2
    <section id="section1" tabIndex={-1} className="text-end">
      

      <h6 style={{ fontWeight: "bold" }} className="mb-2">
        - مثلث عشق استرنبرگ: ترکیب صمیمیت، شهوت و تعهد
      </h6>

      <p>
        رابرت استرنبرگ عشق را ترکیبی از سه مؤلفه‌ اصلی می‌داند: <br />
        <strong>صمیمیت:</strong> نزدیکی و ارتباط عاطفی <br />
        <strong>شهوت:</strong> جاذبه و هیجان فیزیکی <br />
        <strong>تعهد: </strong> تصمیم به حفظ رابطه <br />
        بر اساس این سه مؤلفه، هشت نوع عشق تعریف می‌شود، از جمله:
        <br />
        <strong>عشق رمانتیک </strong> (صمیمیت + شهوت) <br />
        <strong>عشق کامل</strong> (ترکیب هر سه مؤلفه) <br />
        <strong>عشق خالی</strong> (فقط تعهد) <br />
        <strong>عشق همنشینی</strong> (صمیمیت + تعهد) <br />
      </p>

       <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">
        - شناخت بهتر عشق: تست‌های روانشناسی
      </h6>
       <p className="border-end border-3">
        برای درک بهتر احساسات و روابط عاشقانه، تست‌های روان‌شناسی متعددی طراحی
        شده‌اند: <br />
        <strong>تست مثلث عشق استرنبرگ: </strong> سنجش میزان صمیمیت، شهوت و تعهد
        در رابطه
        </p>
    </section>,
    // ستون 3
    <section id="section2" tabIndex={-1} className="text-end">
     
    <p className="border-end border-3 pe-4">
        
        <strong>تست زبان‌های عشق</strong> (گری چاپمن): شناسایی روش‌های ابراز و
        دریافت عشق
        <br />
        <strong>تست سبک دلبستگی: </strong>بررسی نوع وابستگی در روابط عاطفی
        <br />
        <strong>تست نگرش‌های عشقی هازن و شیور:</strong>شناسایی نوع غالب عشق (از
        پرشور تا منطقی و وسواسی)
        <br />
        <strong>تست اعتماد و وفاداری:</strong> بررسی احساس امنیت و اعتماد در
        رابطه
        <br />
        <strong>تست سازگاری زوجین:</strong> ارزیابی هماهنگی در ارزش‌ها، اهداف و
        سبک زندگی
        <br />
        <strong>تست صمیمیت عاطفی: </strong>سنجش عمق رابطه عاطفی و میزان وابستگی
        احساسی
        <br />
      </p>
    </section>,
  ];

  return (
    <>
      {/* <NavbarTop /> */}

      <div className="container py-3">
        <h5 className="fw-bold mb-4">
          عشق از نگاه روانشناسی: فراتر از رویاهای رمانتیک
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