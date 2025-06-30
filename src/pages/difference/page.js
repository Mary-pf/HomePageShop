import React from "react";
import { FiPhone } from "react-icons/fi";
import { FaHourglassHalf } from "react-icons/fa";
import Link from "next/link";

function Article() {
  const columns = [
    // ستون 1
<React.Fragment key="column1">
      <p className="fst-italic text-secondary border-start border-3 ps-3 my-3 text-end">
        نمرات کلی آزمون IQ بین زنان و مردان تفاوت چندانی ندارد؛ اما در بخش‌های مختلف، تفاوت‌هایی مشاهده می‌شود.
      </p>
      <section id="section1" tabIndex={-1} className="text-end ps-4">
        <h6 style={{ fontWeight: "bold" }} className="mb-2">
- مهارت‌های فضایی و ریاضی
        </h6>
        <p>
مردان معمولاً در مهارت‌های فضایی و حل مسائل پیچیده ریاضی بهتر عمل می‌کنند، مانند تصور اشیا در فضا یا مسیریابی.
        </p>

        <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">- مهارت‌های کلامی و زبان‌شناسی</h6>
      <p>
زنان در مهارت‌های زبانی، مانند خواندن، نوشتن و حافظه کلامی عملکرد بهتری دارند که ممکن است ناشی از عوامل تربیتی و اجتماعی باشد.
      </p>
      </section>
      </React.Fragment>,
    // ستون 2
    <section key="column2" id="section1" tabIndex={-1} className="text-end">
      

      <h6 style={{ fontWeight: "bold" }} className="mb-2">
- هوش هیجانی: شناخت و مدیریت احساسات
      </h6>

      <p>
زنان معمولاً در شناخت و مدیریت احساسات خود و دیگران بهتر عمل می‌کنند و این مهارت به ویژه در روابط اجتماعی اهمیت دارد.
      </p>

       <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">
- تفاوت‌های ساختاری مغز
      </h6>
       <p className="border-end border-3">
مغز زنان ارتباطات قوی‌تری بین دو نیمکره دارد که کمک به انجام همزمان چند کار می‌کند، در حالی که مغز مردان بیشتر روی تمرکز روی یک کار خاص متمرکز است. این تفاوت‌ها به معنای برتری یکی بر دیگری نیست.
        </p>
    </section>,
    // ستون 3
    <section key="column3" id="section2" tabIndex={-1} className="text-end">
     
       <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">
 - تأثیرات تربیتی و فرهنگی
      </h6>
    <p className="border-end border-3 pe-4">
        
       فرهنگ و تربیت نقش مهمی در شکل‌گیری تفاوت‌های هوشی دارند؛ انتظارات و نحوه تربیت دختران و پسران بر توسعه مهارت‌های شناختی آن‌ها تأثیر می‌گذارد.
      </p>
    </section>,
  ];

  return (
    <>

      <div className="container py-3">
        <h5 className="fw-bold mb-4">
تفاوت‌های هوش زن و مرد از زاویه علم: افسانه یا حقیقت؟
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