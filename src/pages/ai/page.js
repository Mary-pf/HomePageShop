import React from "react";
import { FiPhone } from "react-icons/fi";
import { FaHourglassHalf } from "react-icons/fa";
import Link from "next/link";

function Article() {
  const columns = [
    // ستون 1
    <React.Fragment key="column1">

      <p className="fst-italic text-secondary border-start border-3 ps-3 my-3 text-end">
      هوش مصنوعی در روان‌درمانی به‌عنوان مکملی هوشمند در کنار درمانگران عمل می‌کند. از چت‌بات‌های درمانی تا تحلیل احساسات کاربر، این ابزارها به شناسایی و کنترل اضطراب و افسردگی کمک می‌کنند.
</p>
      <section id="section1" tabIndex={-1} className="text-end ps-4">
        <h6 style={{ fontWeight: "bold" }} className="mb-2">
        - آیا ربات می‌تواند درمانگر باشد؟
        </h6>
        <p>
        هرچند این فناوری می‌تواند دستیار خوبی باشد، اما نمی‌تواند جایگزین کامل یک روان‌درمانگر انسانی شود. همدلی، قضاوت انسانی و درک عمیق روانی هنوز فراتر از توانایی‌های یک الگوریتم است.
        </p>

        <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">- چت‌بات‌های درمانگر؛ گوش شنوا یا نسخه ماشینی؟</h6>
      <p>
      <p>
یکی از کاربردهای رایج هوش مصنوعی در روان‌درمانی، استفاده از چت‌بات‌های درمانی مانند Woebot یا Wysa است. این ربات‌ها می‌توانند در لحظاتی که درمانگر در دسترس نیست، نقش &quot;دوست همدل دیجیتال&quot; را ایفا کنند و تکنیک‌های CBT (درمان شناختی رفتاری) را آموزش دهند.
اما پرسش جدی اینجاست:
آیا هوش مصنوعی می‌تواند احساس واقعی، همدلی و دلسوزی انسانی را جایگزین کند؟
</p>

      </p>
      </section>
    </React.Fragment>,
    // ستون 2
    <section key="column3" id="section2" tabIndex={-1} className="text-end">

      <h6 style={{ fontWeight: "bold" }} className="mb-2">
- چالش‌ها: خط قرمزهای روانی
      </h6>

      <p>
      <p>
 <strong>نبود قضاوت انسانی:</strong> <br />
  هوش مصنوعی نمی‌تواند پیچیدگی‌های روان انسان را همانند یک متخصص درک کند.
</p>

<p>
  <strong>امنیت و حریم خصوصی:</strong> <br />
  داده‌های روانی افراد بسیار حساس‌اند؛ چگونه می‌توان مطمئن بود این اطلاعات به درستی محافظت می‌شوند؟
</p>

<p>
  <strong>اعتماد کاذب:</strong> <br />
  کاربران ممکن است به این ابزارها بیش از حد اعتماد کنند و از مراجعه به متخصص واقعی غافل بمانند.
</p>

      </p>

      
    </section>,
    // ستون 3
    <section key="column3" id="section2" tabIndex={-1} className="text-end">
     
     <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">
- هوش مصنوعی؛ آینه‌ای برای شناخت بهتر خود؟
      </h6>
       <p className="border-end border-3">
       اگرچه هوش مصنوعی نمی‌تواند جای روان‌درمانگر را بگیرد، اما می‌تواند آینه‌ای دقیق از الگوهای فکری و احساسی ما باشد. ابزارهای تحلیل‌گر احساسات، می‌توانند به فرد نشان دهند که چه زمان‌هایی دچار افت خلق می‌شود یا با چه محرک‌هایی واکنش شدید دارد.
        </p>
    </section>,
  ];

  return (
    <>

      <div className="container py-3">
        <h5 className="fw-bold mb-4">
        هوش مصنوعی در روان‌درمانی: دوست یا دشمن؟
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