import React from "react";
import { FiPhone } from "react-icons/fi";
import { FaHourglassHalf } from "react-icons/fa";
import Link from "next/link";

function Article() {
  const columns = [
    // ستون 1
<React.Fragment key="column1">

      <p className="fst-italic text-secondary border-start border-3 ps-3 my-3 text-end">
موفقیت در کارآفرینی به ویژگی‌های شخصیتی خاصی وابسته است که به فرد کمک می‌کند در مسیر راه‌اندازی و رشد کسب‌وکار موفق عمل کند. این مقاله به تحلیل این ویژگی‌ها و معرفی آزمون شخصیت کارآفرین EPT می‌پردازد.
      </p>
      <section id="section1" tabIndex={-1} className="text-end ps-4">
        <h6 style={{ fontWeight: "bold" }} className="mb-2">
- کانون کنترل درونی: کلید موفقیت
        </h6>
        <p>
کارآفرینان موفق باور دارند که نتایج زندگی تحت تأثیر تلاش‌ها و تصمیمات خودشان است. این باور، اعتمادبه‌نفس و مقاومت در برابر مشکلات را تقویت می‌کند و به موفقیت کمک می‌کند.
        </p>

        <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">- سلامت فکری: نوآوری و سازگاری سریع</h6>
      <p>
توانایی تغییر سریع نگرش‌ها و یافتن راه‌حل‌های خلاقانه به کارآفرینان اجازه می‌دهد تا به سرعت به تغییرات بازار واکنش نشان دهند و ایده‌های نوآورانه را اجرا کنند.
      </p>
      </section>
      </React.Fragment>,
    // ستون 2
    <section key="column2" id="section1" tabIndex={-1} className="text-end">
      

      <h6 style={{ fontWeight: "bold" }} className="mb-2 mt-3">
- ریسک‌پذیری متعادل: مدیریت بهینه ریسک‌ها
      </h6>

      <p>
موفق‌ترین کارآفرینان ریسک‌های حساب‌شده و معقول را می‌پذیرند و بر اساس تحلیل دقیق تصمیم‌گیری می‌کنند، که این باعث افزایش شانس موفقیتشان می‌شود.
      </p>

       <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">
- توفیق طلبی: انگیزه و پشتکار
      </h6>
       <p className="border-end border-3">
کارآفرینان موفق اهداف بزرگ و بلندمدت دارند و با انگیزه و تلاش مستمر برای رسیدن به آن‌ها می‌کوشند.
        </p>
    </section>,
    // ستون 3
    <section key="column3" id="section2" tabIndex={-1} className="text-end">
     
       <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">
- چالش‌طلبی: جستجوی فرصت‌های جدید
      </h6>
    <p className="border-end border-3 pe-4">
        
ویژگی جستجو و پذیرش چالش‌های بزرگ، کارآفرینان را به سمت فرصت‌ها و راه‌حل‌های نوآورانه هدایت می‌کند.
      </p>
       <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">
- نتیجه‌گیری
      </h6>
    <p className="border-end border-3 pe-4">
        
شناخت و پرورش این ویژگی‌های شخصیتی کلیدی، همراه با استفاده از آزمون EPT، می‌تواند به بهبود تصمیم‌گیری و افزایش موفقیت در کارآفرینی کمک کند.
      </p>
    </section>,
  ];

  return (
    <>

      <div className="container py-3">
        <h5 className="fw-bold mb-4">
موفقیت در کارآفرینی و ویژگی‌های شخصیتی کلیدی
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