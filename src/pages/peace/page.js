import React from "react";
import { FiPhone } from "react-icons/fi";
import { FaHourglassHalf } from "react-icons/fa";
import Link from "next/link";

function Article() {
  const columns = [
    // ستون 1
    <React.Fragment key="column1">

      <p className="fst-italic text-secondary border-start border-3 ps-3 my-3 text-end">
ازدواج تصمیمی سرنوشت‌ساز در زندگی است که با نگرانی‌ها و تردیدهایی همراه می‌شود. اگر این ترس‌ها به‌درستی مدیریت نشوند، می‌توانند به تصمیمات اشتباه و احساس ناامنی منجر شوند.
      </p>
      <section id="section1" tabIndex={-1} className="text-end ps-4">
        <h6 style={{ fontWeight: "bold" }} className="mb-2">
- علت ترس از ازدواج چیست؟
        </h6>
        <p>
<strong>ترس از انتخاب اشتباه:</strong> نگرانی درباره ناهماهنگی با شریک زندگی و پشیمانی پس از ازدواج.<br />
<strong>ترس از تغییر سبک زندگی:</strong> از دست دادن استقلال یا آزادی شخصی پس از ازدواج.<br />
<strong>ترس از مسئولیت‌ها:</strong> فشارهای عاطفی، مالی و نقش‌های جدید در زندگی مشترک.<br />
<strong>ترس ناشی از شکست‌های قبلی:</strong> تجربه روابط ناموفق گذشته که باعث بی‌اعتمادی می‌شود.<br />
<strong>ترس از ناتوانی در حفظ رابطه:</strong> ترس از جدایی یا عدم توانایی در ادامه رابطه پایدار.

        </p>

     
      </section>
    </React.Fragment>,
    // ستون 2
    <section key="column2" id="section1" tabIndex={-1} className="text-end">
      

      <h6 style={{ fontWeight: "bold" }} className="mb-2">
- چطور ترس از ازدواج را درمان کنیم؟
      </h6>

      <p>
<strong>افزایش خودشناسی:</strong> شناخت دقیق‌تر از خود و انتظارات از زندگی زناشویی.<br />
<strong>مشاوره پیش از ازدواج:</strong> شناسایی و حل نگرانی‌ها با کمک متخصص روان‌شناسی.<br />
<strong>تقویت مهارت ارتباطی:</strong> توانایی گفت‌وگوی مؤثر و شنیدن همدلانه.<br />
<strong>تعیین اهداف مشترک:</strong> برنامه‌ریزی برای آینده باعث آرامش ذهنی می‌شود.<br />
<strong>پذیرش تغییر:</strong> دیدن تغییرات به‌عنوان بخشی طبیعی از زندگی.

      </p>

      
    </section>,
    // ستون 3
    <section key="column3" id="section2" tabIndex={-1} className="text-end">
     
      <h6 style={{ fontWeight: "bold" }} className="mb-2">
- نتیجه‌گیری
      </h6>
    <p className="border-end border-3 pe-4">
ترس از ازدواج کاملاً طبیعی است. شناخت این ترس‌ها و مقابله آگاهانه با آن‌ها، مسیر را برای ساخت یک زندگی مشترک موفق، هموار می‌سازد.
      </p>
    </section>,
  ];

  return (
    <>

      <div className="container py-3">
        <h5 className="fw-bold mb-4">
ترس از ازدواج چیست؟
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