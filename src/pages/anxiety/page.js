import React from "react";
import { FiPhone } from "react-icons/fi";
import { FaHourglassHalf } from "react-icons/fa";
import Link from "next/link";

function Article() {
  const columns = [
    // ستون 1
    <React.Fragment key="column1">
      <p className="fst-italic text-secondary border-start border-3 ps-3 my-3 text-end">
      <strong>اضطراب</strong> یکی از شایع‌ترین اختلالات روانی در جهان امروز است. از نگرانی ساده تا حملات شدید پانیک، این اختلال می‌تواند زندگی فرد را در ابعاد مختلف تحت‌تأثیر قرار دهد. در ادامه، نگاهی جامع به دلایل، انواع و راه‌های درمان اضطراب خواهیم داشت.
      </p>
      <section id="section1" tabIndex={-1} className="text-end ps-4">
        <h6 style={{ fontWeight: "bold" }} className="mb-2">
- اضطراب چیست؟
        </h6>
        <p>
<strong>اضطراب</strong> حالتی روانی‌-‌بدنی شامل نگرانی، ترس و تنش است. در حالت طبیعی، نقش محافظتی دارد؛ اما اگر بی‌دلیل و مزمن شود، به یک اختلال تبدیل می‌شود.
        </p>

        <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">- دلایل اضطراب</h6>
      <p>
      <strong>1. ژنتیک و شیمی مغز:</strong> کاهش سروتونین و زمینه ارثی نقش کلیدی دارد. <br />
<strong>2. فشارهای محیطی:</strong> مانند مشکلات مالی یا تجربه‌های آسیب‌زا. <br />
<strong>3. ویژگی‌های روانی:</strong> کمال‌گرایی یا نگرانی مداوم.


      </p>
      </section>
    </React.Fragment>,
    // ستون 2
    <section key="column2" id="section1" tabIndex={-1} className="text-end">
      

      <h6 style={{ fontWeight: "bold" }} className="mb-2">
- انواع اختلالات اضطرابی بر اساس DSM-5
      </h6>

      <p>
      <strong>اضطراب فراگیر (GAD):</strong> نگرانی دائمی درباره مسائل مختلف.

<strong>اختلال پانیک:</strong> حملات ناگهانی و شدید وحشت.

<strong>آگورافوبیا:</strong> ترس از ترک خانه یا حضور در مکان‌های شلوغ.

<strong>اضطراب اجتماعی:</strong> ترس از قضاوت شدن در جمع.

<strong>فوبیاهای خاص:</strong> ترس‌های شدید مانند ترس از ارتفاع یا خون.

<strong>اضطراب جدایی:</strong> ترس از دوری از عزیزان (در کودکان و بزرگسالان).

<strong>سکوت انتخابی:</strong> ناتوانی در صحبت در جمع با وجود توانایی گفتار.


      </p>

    </section>,
    // ستون 3
    <section key="column3" id="section2" tabIndex={-1} className="text-end">
     
      <h6 style={{ fontWeight: "bold" }} className="mb-2">
- آزمون تخصصی:
      </h6>
    <p className="border-end border-3 pe-4">
        
        
استفاده از آزمون معتبر <strong>اضطراب کتل (CAQ)</strong> برای شناخت عمق اضطراب و ویژگی‌های شخصیتی توصیه می‌شود
      </p>
    </section>,
  ];

  return (
    <>

      <div className="container py-3">
        <h5 className="fw-bold mb-4">
        اضطراب؛ دشمن خاموش ذهن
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