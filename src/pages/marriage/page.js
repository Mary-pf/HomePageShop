import React from "react";
import { FiPhone } from "react-icons/fi";
import { FaHourglassHalf } from "react-icons/fa";
import Link from "next/link";

function Article() {
  const columns = [
    // ستون 1
<React.Fragment key="column1">

      <p className="fst-italic text-secondary border-start border-3 ps-3 my-3 text-end">
رضایت زناشویی نقش مهمی در سلامت روان، کاهش استرس و کیفیت کلی زندگی دارد. شناخت عوامل مؤثر بر این رضایت، برای داشتن رابطه‌ای موفق ضروری است.
      </p>
      <section id="section1" tabIndex={-1} className="text-end ps-4">
        <h6 style={{ fontWeight: "bold" }} className="mb-2">
- عوامل کلیدی در رضایت زناشویی
        </h6>
        <p>
<strong>ارتباط مؤثر:</strong> گفت‌وگوی باز و شنیدن فعال، پایه‌ای برای درک متقابل.<br />
<strong>اعتماد:</strong> احساس امنیت و صداقت، سنگ‌بنای رابطه پایدار.<br />
<strong>حمایت عاطفی:</strong> همراهی در سختی‌ها و شادی‌ها، احساس نزدیکی را افزایش می‌دهد.<br />
<strong>احترام متقابل:</strong> پذیرش تفاوت‌ها و توجه به ارزش‌های فردی.<br />
<strong>درک نیازها:</strong> شناخت و پاسخ به نیازهای عاطفی و فیزیکی همسر.<br/>
        </p>    
      </section>
      </React.Fragment>,
    // ستون 2
    <section key="column2" id="section1" tabIndex={-1} className="text-end">
      

      <h6 style={{ fontWeight: "bold" }} className="mb-2">
- اهمیت مهارت حل تعارض
      </h6>

      <p>
      تعارض اجتناب‌ناپذیر است، اما شیوه برخورد با آن تعیین‌کننده کیفیت رابطه است. پرهیز از سرزنش، سکوت و انتقاد و جایگزینی آن با گفت‌وگوی مؤثر، راهکار اصلی است.
      </p>

       <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">
- راهکارهای افزایش رضایت زناشویی
      </h6>
       <p className="border-end border-3">
<strong>زمان اختصاصی برای دو نفر:</strong> وقت گذراندن بدون مزاحمت‌های بیرونی.<br />
<strong>توجه به نیازهای همدیگر:</strong> محبت، ابراز عشق و همدلی، پایه‌های ارتباطی قوی‌تر.<br />
<strong>قدردانی روزانه:</strong> تشکرهای ساده، احساس ارزشمندی را تقویت می‌کند.<br />
<strong>ارتباط باز و مداوم:</strong> حل زودهنگام مشکلات و گفتگو درباره احساسات.<br />

        </p>
    </section>,
    // ستون 3
    <section key="column3" id="section2" tabIndex={-1} className="text-end">

       <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">
- رضایت زناشویی؛ الگوی سالم برای خانواده
      </h6>
     
    <p className="border-end border-3 pe-4">
       رابطه خوب والدین، محیطی امن برای رشد فرزندان فراهم می‌کند و الگویی مثبت برای آینده آن‌ها می‌سازد.
      </p>
       <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">
- نتیجه‌گیری
      </h6>
     
    <p className="border-end border-3 pe-4">
با شناخت، تمرین و تقویت مهارت‌های ارتباطی و عاطفی، می‌توان کیفیت زندگی مشترک را ارتقاء داد و به رضایتی پایدار در زندگی زناشویی دست یافت.
      </p>
    </section>,
  ];

  return (
    <>

      <div className="container py-3">
        <h5 className="fw-bold mb-4">
رضایت زناشویی؛ پایه‌ای برای سلامت و خوشبختی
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