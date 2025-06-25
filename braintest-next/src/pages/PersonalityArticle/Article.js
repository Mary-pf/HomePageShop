import { FiPhone } from "react-icons/fi";
import { FaHourglassHalf } from "react-icons/fa";
import NavbarTop from "../../layout/Navbar/NavbarTop";
import Link from "next/link";

function Article() {
  const columns = [
    // ستون 1
    <>
      <p className="fst-italic text-secondary border-start border-3 ps-3 my-3 text-center">
        اختلالات شخصیت از مهم‌ترین و پیچیده‌ترین مسائل روانشناسی هستند که تأثیر
        زیادی بر زندگی فرد دارند. تشخیص آن‌ها دشوار است و ممکن است اشتباه شود؛
        شناخت این چالش‌ها برای درمان مؤثر ضروری است.
      </p>
      <section id="section1" tabIndex={-1} className="text-end">
        <h6 style={{ fontWeight: "bold" }} className="mb-2"> - پیچیدگی علائم و تشخیص اشتباه</h6>
        <p>
          تشخیص اختلالات شخصیت دشوار است زیرا علائم آن‌ها با دیگر اختلالات روانی
          مانند افسردگی یا اضطراب هم‌پوشانی دارد.
        </p>

        <p className="mb-2">
        <strong>مثال:</strong> اختلال شخصیت مرزی ممکن است با افسردگی یا اضطراب
        اشتباه گرفته شود
        <br />
        <strong>راهکار: </strong> آموزش دقیق به روانشناسان و روانپزشکان برای
        تشخیص درست.
      </p>
      </section>
    </>,
    // ستون 2
    <section id="section1" tabIndex={-1} className="text-end">
      
      <h6 style={{ fontWeight: "bold" }} className="my-2">- پیش‌داوری‌ها و باورهای نادرست</h6>
      <p>
        باور نادرست: اختلالات شخصیت تغییرناپذیرند.
        <br /> نتیجه این طرز فکر: ناامیدی از درمان و نادیده‌گرفتن نیاز به
        مداخله.
        <br /> <strong>راهکار:</strong>آگاهی‌بخشی به جامعه و متخصصان درباره
        امکان درمان و مدیریت این اختلالات.
      </p>

       <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2"> - چشم‌اندازی برای مداخله مؤثر</h6>
      <p className="border-end border-3 pe-4">
        تشخیص اختلالات شخصیت نه تنها یک گام ضروری در مسیر درمان است، بلکه نقش
        تعیین‌کننده‌ای در پیشگیری از مشکلات روانی و اجتماعی جدی‌تر ایفا می‌کند.
        <br />
        </p>
    </section>,
    // ستون 3
    <section id="section2" tabIndex={-1} className="text-end">
     <p className="mt-2">
        با آموزش دقیق به متخصصان، افزایش آگاهی عمومی، و تغییر نگرش‌های منفی
        رایج، می‌توان مسیر بهتری برای شناسایی، درمان و بهبود کیفیت زندگی افراد
        مبتلا فراهم کرد.
        <br />
        <strong>یادمان باشد: </strong> اختلالات شخصیت نیز مانند سایر اختلالات
        روانی، با تشخیص به‌موقع و درمان مناسب، قابل مدیریت و حتی بهبود هستند.
      </p>
    </section>,
  ];

  return (
    <>
      {/* <NavbarTop /> */}

      <div className="container py-3">
        <h5 className="fw-bold mb-4">
          ضرورت شناسایی اختلالات شخصیت در درمان‌های روانشناختی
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
            <Link
              href="https://www.braintest.ir"
              className="site-link text-decoration-none"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.braintest.ir
            </Link>
          </div>
        
      </div>
    </>
  );
}

export default Article;