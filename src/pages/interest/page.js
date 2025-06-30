import React from "react";
import { FiPhone } from "react-icons/fi";
import { FaHourglassHalf } from "react-icons/fa";
import Link from "next/link";

function Article() {
  const columns = [
    // ستون 1
<React.Fragment key="column1">

      <p className="fst-italic text-secondary border-start border-3 ps-3 my-3 text-end">
شناخت علاقه شغلی، کلید موفقیت و انگیزه در مسیر حرفه‌ای است.
      </p>
      <section id="section1" tabIndex={-1} className="text-end ps-4">
        <h6 style={{ fontWeight: "bold" }} className="mb-2">
- خودآگاهی: اولین گام
        </h6>
        <p>
شناخت علایق، ارزش‌ها و ویژگی‌های شخصیتی با پرسش از خود و امتحان فعالیت‌های جدید.
        </p>

        <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">- ارزیابی مهارت‌ها و توانایی‌ها</h6>
      <p>
      شناسایی توانمندی‌های فردی با کمک تست‌ها و بازخورد اطرافیان.
      </p>
        <h6 style={{ fontWeight: "bold" }} className="mb-2">
- تست‌های شغلی معتبر
      </h6>

      <p>
<strong>تست استرانگ:</strong> شناسایی حوزه‌های شغلی مورد علاقه<br />
<strong>مایرز-بریگز (MBTI):</strong> تعیین نوع شخصیت و شغل‌های مناسب<br />
</p>
      </section>
</React.Fragment>,
    // ستون 2
    <section key="column2" id="section1" tabIndex={-1} className="text-end">
      

    <p>
<strong>تست هالند:</strong> دسته‌بندی علایق شغلی در ۶ گروه<br />
<strong>تست کلر:</strong> ارزیابی مهارت‌های اداری و مدیریتی

      </p>

       <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">
- جستجوی فرصت‌های شغلی
      </h6>
       <p className="border-end border-3">
استفاده از سایت‌های کاریابی، لینکدین و منابع آموزشی برای پیدا کردن شغل‌های مرتبط با علاقه و مهارت.
        </p>
       <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">
- مشاوره و گفتگو با متخصصان
      </h6>
       <p className="border-end border-3">
گرفتن دیدگاه و تجربه از افراد حرفه‌ای و مشاوران شغلی برای انتخاب بهتر.
        </p>
    </section>,
    // ستون 3
    <section key="column3" id="section2" tabIndex={-1} className="text-end">
     
       <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">
- کسب تجربه عملی
      </h6>
    <p className="border-end border-3 pe-4">
        
      کارآموزی و داوطلبی در حوزه‌های مختلف برای شناخت بهتر علاقه و مهارت‌ها.
      </p>
       <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">
- پذیرش تغییر و رشد
      </h6>
    <p className="border-end border-3 pe-4">  
علاقه‌ها ممکن است در طول زمان تغییر کنند و تغییر مسیر شغلی فرصتی برای یادگیری و رشد است.
      </p>
    </section>,
  ];

  return (
    <>

      <div className="container py-3">
        <h5 className="fw-bold mb-4">
اهمیت پیدا کردن علاقه شغلی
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