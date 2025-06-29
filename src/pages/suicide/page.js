import { FiPhone } from "react-icons/fi";
import { FaHourglassHalf } from "react-icons/fa";
import NavbarTop from "../../layout/Navbar/NavbarTop";
import Link from "next/link";

function Article() {
  const columns = [
    // ستون 1
    <>
      <p className="fst-italic text-secondary border-start border-3 ps-3 my-3 text-end">
افکار خودکشی موضوعی حساس در حوزه سلامت روان است که به دلایل مختلفی مانند استرس شدید، اختلالات روانی یا بحران‌های عاطفی ایجاد می‌شود. این مقاله به بررسی علل، نشانه‌ها و راه‌های پیشگیری از این افکار می‌پردازد.
      </p>
      <section id="section1" tabIndex={-1} className="text-end ps-4">
        <h6 style={{ fontWeight: "bold" }} className="mb-2">
- دلایل و عوامل مؤثر بر خودکشی
        </h6>
        <p>
<strong>اختلالات روانی: </strong> افسردگی، اختلال دوقطبی و اضطراب‌ها باعث افزایش خطر افکار خودکشی می‌شوند. <br /> <strong>افسردگی،</strong> اختلال دوقطبی و اضطراب‌ها باعث افزایش خطر افکار خودکشی می‌شوند. <br /> سوء استفاده، طلاق یا مرگ عزیزان می‌توانند این افکار را برانگیزند. <br /> <strong>سوء استفاده</strong> طلاق یا مرگ عزیزان می‌توانند این افکار را برانگیزند.
        </p>

    
      </section>
    </>,
    // ستون 2
    <section id="section1" tabIndex={-1} className="text-end">
      
          <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">- نشانه‌ها و علائم افکار خودکشی</h6>
      <p>
صحبت مکرر درباره خودکشی یا بی‌ارزش بودن
<br />
تغییرات ناگهانی رفتار و خلق و خو مانند انزوا و کاهش علاقه‌ها
<br />
آسیب عمدی به خود یا زخم‌های غیرمعمول
<br />
تهدید یا اقدام به خودکشی که نیازمند مداخله فوری است
      </p>

      <h6 style={{ fontWeight: "bold" }} className="mb-2">
- راه‌های پیشگیری و کمک
      </h6>

      <p>
<strong>ارتباط و گفتگو:</strong> ایجاد فضای امن و بدون قضاوت برای شنیده شدن فرد<br />
<strong>مشاوره و درمان:</strong> مراجعه به متخصصان سلامت روان و استفاده از روان‌درمانی یا دارو<br />
<strong>پرسش‌نامه BSS:</strong> ابزار معتبر برای سنجش شدت افکار خودکشی<br />


      </p>


    </section>,
    // ستون 3
    <section id="section2" tabIndex={-1} className="text-end">
      <p className="mt-2">
        <strong>پشتیبانی اجتماعی:</strong> حمایت خانواده و دوستان برای افزایش احساس امنیت<br />
<strong>آموزش و آگاهی‌رسانی:</strong> کاهش انگ‌زدن و بهبود دسترسی به منابع کمکی
      </p>
     
       <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">
- نتیجه‌گیری
      </h6>
    <p className="border-end border-3 pe-4">
      افکار خودکشی موضوعی جدی است که نیازمند توجه و درک عمیق است. با شناخت علل و نشانه‌ها و فراهم کردن حمایت مناسب می‌توان به افراد کمک کرد و زندگی آن‌ها را بهبود بخشید.
      </p>
    </section>,
  ];

  return (
    <>
      {/* <NavbarTop /> */}

      <div className="container py-3">
        <h5 className="fw-bold mb-4">
افکار خودکشی؛ زنگ خطر خاموش ذهن
        </h5>
        <div className="row pt-3">
          {columns.map((content, i) => (
            <div className="col-md-4" key={i}>
              {content}
            </div>
          ))}
        </div>
         <div className="d-flex justify-content-between align-items-center px-3 text-center mt-3">
            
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