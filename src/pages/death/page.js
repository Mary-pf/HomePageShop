import React from "react";
import { FiPhone } from "react-icons/fi";
import { FaHourglassHalf } from "react-icons/fa";
import Link from "next/link";

function Article() {
  const columns = [
    // ستون 1
    <React.Fragment key="column1">

      <p className="fst-italic text-secondary border-start border-3 ps-3 my-3 text-end">
اضطراب مرگ یا «تاناتوفوبیا» یکی از ترس‌های شایع است که بر سلامت روان و کیفیت زندگی افراد تأثیر می‌گذارد و ممکن است در هر سنی بروز کند.
      </p>
      <section id="section1" tabIndex={-1} className="text-end ps-4">
        <h6 style={{ fontWeight: "bold" }} className="mb-2">
- تعریف و دلایل اضطراب مرگ
        </h6>
        <p>
اضطراب مرگ یعنی ترس از مرگ و ناشناخته‌های پس از آن. دلایل اصلی شامل بی‌اطلاعی از وضعیت پس از مرگ، مواجهه با بیماری‌های جدی، از دست دادن عزیزان و تضادهای فلسفی یا دینی است.
        </p>

      </section>
      </React.Fragment>,
    // ستون 2
    <section key="column2" id="section1" tabIndex={-1} className="text-end">
      
        <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">- علائم اضطراب مرگ</h6>
      <p>
فکرهای مکرر درباره مرگ، حملات پانیک، اجتناب از موقعیت‌های مرتبط با مرگ و مشکلات خواب از علائم رایج این اضطراب هستند.
      </p>

      <h6 style={{ fontWeight: "bold" }} className="mb-2">
- روش‌های مدیریت اضطراب مرگ
      </h6>

   

      
       <p className="border-end border-3">
مراجعه به روان‌شناس، درمان شناختی-رفتاری، تمرینات آرامش‌بخش، پذیرش مرگ به عنوان بخشی از زندگی و گفت‌وگو درباره مرگ، راهکارهای موثر برای کاهش این اضطراب‌اند.
        </p>
    </section>,
    // ستون 3
    <section key="column3" id="section2" tabIndex={-1} className="text-end">

      <h6 style={{ fontWeight: "bold" }} className="mb-2 mt-3">
- نتیجه‌گیری
      </h6>
     
    <p className="border-end border-3 pe-4">
        
اضطراب مرگ قابل مدیریت است و با روش‌های مناسب می‌توان زندگی آرام‌تر و با کیفیت‌تری داشت.
      </p>
    </section>,
  ];

  return (
    <>

      <div className="container py-3">
        <h5 className="fw-bold mb-4">
اضطراب مرگ: ترسی رایج و عمیق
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