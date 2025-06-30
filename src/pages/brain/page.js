import React from "react";
import { FiPhone } from "react-icons/fi";
import { FaHourglassHalf } from "react-icons/fa";
import Link from "next/link";

function Article() {
  const columns = [
    // ستون 1
    <React.Fragment key="column1">

      <p className="fst-italic text-secondary border-start border-3 ps-3 my-3 text-end">
هوش دو نوع است: هوش سیال که شامل توانایی حل مسائل جدید و تفکر انتقادی است و با بالا رفتن سن کاهش می‌یابد، و هوش متبلور که شامل دانش و تجربیات گذشته است و با سن بیشتر، بهتر می‌شود. بنابراین ممکن است افراد مسن در یادگیری مسائل جدید کندتر باشند اما از نظر دانش و تجربه غنی‌تر هستند.
      </p>
      <section id="section1" tabIndex={-1} className="text-end ps-4">
        <h6 style={{ fontWeight: "bold" }} className="mb-2">
- راه‌های تقویت هوش
        </h6>
        <p>
با انجام فعالیت‌های ذهنی هدفمند می‌توان کاهش هوش سیال را کند کرد یا حتی بهبود داد. یادگیری مداوم، بازی‌های فکری، مطالعه کتاب و شرکت در بحث‌های علمی، ورزش منظم و تمرینات ذهنی مثل مدیتیشن از مهم‌ترین روش‌ها برای فعال نگه داشتن مغز هستند.
        </p>
      </section>
      </React.Fragment>,
    // ستون 2
    <section key="column2" id="section1" tabIndex={-1} className="text-end">
      

      <h6 style={{ fontWeight: "bold" }} className="mb-2 mt-3">
-تأثیر فعالیت‌های ذهنی بر سلامت شناختی
      </h6>

      <p>
فعالیت‌های ذهنی منظم نه تنها به حفظ هوش کمک می‌کنند بلکه خطر بیماری‌هایی مانند آلزایمر و زوال عقل را کاهش می‌دهند. مغز مانند عضله است و با تمرین مداوم قوی‌تر و مقاوم‌تر می‌شود.
      </p>

       <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">
- تست‌های هوش برای بزرگسالان
      </h6>
       <p className="border-end border-3">
آزمون‌های معتبری مانند وکسلر بزرگسالان (WAIS)، استنفورد-بینه و کتل برای سنجش توانایی‌های ذهنی و شناختی وجود دارند که می‌توانند نقاط قوت و ضعف افراد را نشان دهند و به برنامه‌ریزی بهتر کمک کنند.
        </p>
    </section>,
    // ستون 3
    <section key="column3" id="section2" tabIndex={-1} className="text-end">
       <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">
- نتیجه‌گیری
      </h6>
     
    <p className="border-end border-3 pe-4">
        
افزایش سن به‌طور طبیعی توانایی‌های شناختی را کاهش می‌دهد اما این روند غیرقابل تغییر نیست. با تمرین‌های ذهنی مداوم و یادگیری می‌توان هوش را حفظ و تقویت کرد. هوش یک قابلیت قابل رشد است که در هر سنی می‌توان روی آن کار کرد.
      </p>
    </section>,
  ];

  return (
    <>

      <div className="container py-3">
        <h5 className="fw-bold mb-4">
تغییرات هوش با افزایش سن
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