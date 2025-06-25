import { FiPhone } from "react-icons/fi";
import { FaHourglassHalf } from "react-icons/fa";
import NavbarTop from "../../layout/Navbar/NavbarTop";
import Link from "next/link";

function Article() {
  const columns = [
    // ستون 1
    <>
      <p className="fst-italic text-secondary border-start border-3 ps-3 my-3 text-center">
        چرا برخی افراد همیشه احساس رضایت و شادی دارند، اما دیگران همچنان به
        دنبال خوشبختی‌اند؟ پاسخ این پرسش در نیازهای اساسی انسان‌ها نهفته است.
        این مقاله به بررسی تئوری نیازهای گلاسر می‌پردازد و نشان می‌دهد چگونه
        شناخت این نیازها می‌تواند به درک بهتر رفتار و روابط انسانی کمک کند.
      </p>
      <section id="section1" tabIndex={-1} className="text-end">
        <h6 style={{ fontWeight: "bold" }} className="mb-2">
          - چگونه در زندگی روزمره احساس شادی و رضایت بیشتری کنیم؟
        </h6>
        <p>
          تمام رفتارهای انسان ناشی از تلاش برای برآورده کردن پنج نیاز ذاتی است و
          کیفیت زندگی ما به‌طور مستقیم به نحوه تأمین این نیازها بستگی دارد.
        </p>
        <h6 style={{ fontWeight: "bold" }} className="my-2">- نیاز به محبت و تعلق</h6>
        <p>
          نیاز به ایجاد و حفظ ارتباطات عاطفی با دیگران
          <br />
          کمبود این نیاز → تنهایی، اضطراب.
          <br />
          تأمین آن → رضایت و خوشبختی.
        </p>
      </section>
    </>,
    // ستون 2
    <section id="section1" tabIndex={-1} className="text-end">
      <h6 style={{ fontWeight: "bold" }} className="mb-2">- نیاز به قدرت</h6>
      <p>
        احساس ارزشمندی، کنترل بر انتخاب‌ها و قدرت تصمیم‌گیری.
        <br />
        در محیط کار و رابطه شخصی اهمیت دارد
        <br />
        مشارکت در تصمیم‌گیری، به رسمیت شناختن موفقیت‌ها → تأمین این نیاز.
      </p>
      <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">- نیاز به آزادی</h6>
      <p>
        امکان تصمیم‌گیری آزادانه، خودمختاری و ابراز وجود
        <br />
        در محیط‌های خلاقانه و آموزشی اهمیت دارد
        <br />
        آزادی → افزایش انگیزه، نوآوری و رضایت
      </p>
      <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">- نیاز به تفریح</h6>
      <p>
        لذت بردن از زندگی و کاهش استرس
        <br /> روش‌ها: فعالیت هنری، ورزشی، تفریح با دوستان
        <br /> در محل کار: جشن‌ها، فعالیت‌های گروهی → افزایش روحیه
      </p>
    </section>,
    // ستون 3
    <section id="section2" tabIndex={-1} className="text-end">
      <h6 style={{ fontWeight: "bold" }} className="mb-2">- نیاز به بقا</h6>
      <p>
        تأمین نیازهای اولیه فیزیکی و امنیت
        <br />
        در جوامع امروزی با درآمد، خدمات درمانی و امنیت تأمین می‌شود
        <br />
        پایه‌ای‌ترین نیاز که بر سایر نیازها تأثیر دارد
      </p>
      <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2 pe-2">
        - چگونه تئوری گلاسر به ما کمک می‌کند؟
      </h6>
      <p className="border-end border-3 pe-3">
        تئوری گلاسر با شناسایی پنج نیاز اساسی، به ما در خودشناسی، بهبود روابط،
        رضایت شغلی و انگیزش تحصیلی کمک می‌کند. توجه به این نیازها در روابط، محیط
        کار و آموزش باعث افزایش بهره‌وری، ثبات عاطفی و رشد فردی می‌شود.
      </p>
    </section>,
  ];

  return (
    <>
      {/* <NavbarTop /> */}

      <div className="container py-3">
        <h5 className="fw-bold mb-4">مقدمه‌ای بر تئوری نیازهای گلاسر</h5>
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