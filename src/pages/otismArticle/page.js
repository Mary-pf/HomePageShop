import React from "react";
import { FiPhone } from "react-icons/fi";
import { FaHourglassHalf } from "react-icons/fa";
import Link from "next/link";

function Article() {
  const columns = [
    // ستون 1
<React.Fragment key="column1">

      <p className="fst-italic text-secondary border-start border-3 ps-3 my-3 text-center">
        اختلال طیف اوتیسم (ASD) یک اختلال عصبی-رشدی است که از کودکی بروز می‌کند
        و با مشکلات در ارتباط، تعامل اجتماعی و رفتارهای تکراری همراه است. این
        اختلال تأثیر عمیقی بر فرد و خانواده دارد.
      </p>
      <section id="section1" tabIndex={-1} className="text-end">
        <h6 style={{ fontWeight: "bold" }} className="mb-2"> - علائم اصلی اوتیسم </h6>
        <p>
          <strong>مشکلات ارتباطی</strong>
          <br />
          تأخیر در گفتار یا ناتوانی در صحبت کردن <br />
          دشواری در استفاده درست از زبان <br /> ضعف در درک حرکات، حالات چهره و
          تماس چشمی
        </p>
        <p className="my-2">
          <strong>تعامل اجتماعی و رفتار تکراری</strong> <br />
          بی‌علاقگی به بازی یا برقراری ارتباط با دیگران <br /> درک ضعیف احساسات
          یا قوانین اجتماعی <br /> رفتارهای تکراری مثل چرخاندن اشیاء یا اصرار بر
          روتین‌ها
        </p>
      </section>
</React.Fragment>,
    // ستون 2
    <section key="column2" id="section1" tabIndex={-1} className="text-end">
      <h6 style={{ fontWeight: "bold" }} className="mb-2">- علت اوتیسم چیست؟</h6>
      <p className="my-2">
        <strong>عوامل ژنتیکی</strong> <br /> نقش مهم ژن‌ها و سابقه خانوادگی در
        بروز اوتیسم
        <br /> <strong>عوامل محیطی</strong> <br /> سن بالای والدین
        <br /> مشکلات دوران بارداری یا زایمان
      </p>
      <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">- چگونه اوتیسم تشخیص داده می‌شود؟</h6>
      <p>
        بررسی سوابق پزشکی و مشاهده رفتار <br /> استفاده از تست‌های استاندارد و
        مصاحبه با والدین <br /> تشخیص توسط تیم متخصص شامل روان‌شناس، پزشک و
        کاردرمانگر
      </p>
         <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">- روش‌های درمان و مدیریت اوتیسم</h6>
      <p>
        <strong>درمان‌های رفتاری (مثل ABA)</strong> <br /> تقویت رفتارهای مثبت و
        مهارت‌های اجتماعی <br />
        </p>
    </section>,
    // ستون 3
    <section key="column3" id="section2" tabIndex={-1} className="text-end">
      <p>
        <strong>گفتاردرمانی</strong> <br /> بهبود گفتار و ارتباط کلامی و
        غیرکلامی <br /> <strong> دارودرمانی</strong> <br />
        کاهش علائم جانبی مثل اضطراب یا بی‌خوابی (با تجویز پزشک) <br />
        <strong>حمایت آموزشی</strong> <br /> برنامه‌های آموزشی ویژه برای نیازهای
        فردی
      </p>

      <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2 pe-2"> - آنچه باید به یاد بسپاریم</h6>
      <p className="border-end border-3 pe-4">
        اوتیسم یک اختلال پیچیده اما قابل مدیریت است. با تشخیص به‌موقع، درمان
        مناسب و حمایت اجتماعی، می‌توان زندگی فرد مبتلا را بهبود داد و مسیر رشد و
        موفقیت او را هموار کرد.
      </p>
    </section>,
  ];

  return (
    <>
      {/* <NavbarTop /> */}

      <div className="container py-3">
        <h5 className="fw-bold mb-4">
          اوتیسم زیر ذره‌بین: گره‌گشایی از یک دنیای متفاوت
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