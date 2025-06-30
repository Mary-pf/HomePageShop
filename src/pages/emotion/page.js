import React from "react";
import { FiPhone } from "react-icons/fi";
import { FaHourglassHalf } from "react-icons/fa";
import Link from "next/link";

function Article() {
  const columns = [
    // ستون 1
<React.Fragment key="column1">

      <p className="fst-italic text-secondary border-start border-3 ps-3 my-3 text-end">
توانایی شناخت و مدیریت احساسات خود و دیگران برای برقراری ارتباط بهتر و تصمیم‌گیری هوشمندانه‌تر.
      </p>
      <section id="section1" tabIndex={-1} className="text-end ps-4">
        <h6 style={{ fontWeight: "bold" }} className="mb-2">
- اهمیت هوش هیجانی
        </h6>
        <p>
مدیریت استرس، بهبود روابط اجتماعی و افزایش خودآگاهی.
        </p>

      </section>
      </React.Fragment>,
    // ستون 2
    <section key="column2" id="section1" tabIndex={-1} className="text-end">
      

      <h6 style={{ fontWeight: "bold" }} className="mb-2">
- راه‌های تقویت هوش هیجانی
      </h6>

      <p>
<strong>خودآگاهی:</strong> شناخت بهتر احساسات خود.<br />
<strong>گوش دادن فعال:</strong> درک بهتر احساسات دیگران.<br />
<strong>مدیریت احساسات:</strong> واکنش سنجیده به موقعیت‌های دشوار.

      </p>

   
    </section>,
    // ستون 3
    <section key="column3" id="section2" tabIndex={-1} className="text-end">
     
        <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">
          - تست هوش هیجانی
          </h6>
      <p>
آزمون بار-آن؛ ارزیابی مهارت‌های احساسی مثل همدلی و کنترل استرس با ۹۰ سؤال.
      </p>
    
    </section>,
  ];

  return (
    <>

      <div className="container py-3">
        <h5 className="fw-bold mb-4">
هوش هیجانی چیست؟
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