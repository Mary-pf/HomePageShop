import React from "react";
import { FiPhone } from "react-icons/fi";
import { FaHourglassHalf } from "react-icons/fa";
import Link from "next/link";

function Article() {
  const columns = [
    // ستون 1
    <React.Fragment key="column1">

      <p className="fst-italic text-secondary border-start border-3 ps-3 my-3 text-end">
        سبک‌های فرزندپروری به شیوه‌ها، نگرش‌ها و فضای عاطفی گفته می‌شود که
        والدین در تربیت فرزندان خود به‌کار می‌گیرند. با اینکه شخصیت کودکان تنها
        از سبک تربیتی والدین شکل نمی‌گیرد، پژوهش‌ها نشان می‌دهد این سبک‌ها تأثیر
        چشمگیری بر رشد رفتاری و شخصیتی کودک — حتی در بزرگسالی — دارند.
      </p>
      <section id="section1" tabIndex={-1} className="text-end ps-4">
        <h6 style={{ fontWeight: "bold" }} className=" mb-2">- سبک‌های فرزندپروری در یک نگاه</h6>
        <p>
          1. مستبدانه (Authoritarian) <br />
          والدین سخت‌گیر، قانون‌محور و کم‌انعطاف هستند. <br />
          از کودک اطاعت کامل می‌خواهند، بدون توضیح دلیل قوانین <br />. ویژگی‌ها:
          نظم شدید، تنبیه، عدم گفت‌وگو اثرات: اضطراب، اعتمادبه‌نفس پایین،
          دروغ‌گویی برای اجتناب از تنبیه
        </p>
        <p>
          2. مقتدرانه (Authoritative)
          <br /> والدین قاطع اما انعطاف‌پذیر هستند. هم قوانین دارند، هم به نیاز
          و احساس کودک پاسخ می‌دهند. <br />
          ویژگی‌ها: ارتباط مؤثر، حمایت عاطفی، مرزهای روشن
          <br />
          اثرات: اعتماد‌به‌نفس بالا، خودکنترلی، موفقیت اجتماعی
        </p>
      </section>
    </React.Fragment>,
    // ستون 2
    <section key="column2" id="section1" tabIndex={-1} className="text-end">
      {/* <h6 style={{ fontWeight: "bold" }}>
        - عضویت در شبکه پیشرو روانشناسان ایران
      </h6> */}

      <p>
        3. سهل‌گیرانه (Permissive)
        <br /> والدین بسیار مهربان‌اند اما حد و مرز مشخصی تعیین نمی‌کنند. بیشتر
        ویژگی‌ها: آزادی زیاد، عدم نظم و انضباط. <br />
        اثرات: ضعف در خودکنترلی، ناتوانی در پذیرش مسئولیت
      </p>
      <p>
        4. غفلت‌گر (Neglectful)
        <br /> والدین بی‌تفاوت یا درگیر مشکلات شخصی هستند و توجهی به نیازهای
        عاطفی یا رفتاری کودک ندارند. ویژگی‌ها: آزادی زیاد، عدم نظم و انضباط
        <br />
        ویژگی‌ها: بی‌توجهی، نبود نظارت یا راهنمایی
        <br />
        اثرات: احساس طردشدگی، مشکلات رفتاری و تحصیلی
      </p>

      <h6 style={{ fontWeight: "bold" }} className=" my-2">
        - فرزندپروری مقتدرانه | تعادل بین قاطعیت و مهربانی
      </h6>
      <p>
        والدین مقتدر، قاطع اما حمایت‌گرند. قانون‌گذاری می‌کنند اما گوش هم
        می‌دهند. <br />
        قوانین روشن + گفت‌وگوی سازنده <br />
        تشویق به استقلال و مسئولیت‌پذیری <br />
        نتیجه = فرزندانی شاد، مستقل، با اعتماد‌به‌نفس و موفق در روابط اجتماعی
      </p>

       <h6 style={{ fontWeight: "bold" }} className=" mt-2">
        - فرزندپروری سهل‌گیرانه | آزادی بدون مرز
      </h6>
    </section>,
    // ستون 3
    <section key="column3" id="section2" tabIndex={-1} className="text-end">
     
      <p>
        والدین سهل‌گیر دوست‌داشتنی‌اند، اما اغلب بدون چارچوب مشخص.
        <br />
        قانون کم، آزادی زیاد
        <br /> بیشتر دوست‌اند تا والد <br /> نتیجه = کودکانی با خودکنترلی ضعیف،
        عملکرد پایین در مدرسه، گرایش به رفتارهای پرخطر
      </p>
      <h6 style={{ fontWeight: "bold" }} className="my-2 pe-2">
        - فرزندپروری بی‌تفاوت (غفلت‌گرا) | کم‌توجه، کم‌ارتباط
      </h6>
      <p className="border-end border-3 pe-4">
        این والدین اغلب از نظر عاطفی یا فیزیکی غایب‌اند و نیازهای کودک را نادیده
        می‌گیرند.
        <br />
        پاسخ‌گویی و نظارت بسیار پایین
        <br /> ارتباط حداقلی با کودک <br /> در موارد شدید، حتی آزار عاطفی یا
        فیزیکی <br /> نتیجه = اعتماد به نفس پایین، مشکلات احساسی، روابط اجتماعی
        ضعیف، عملکرد تحصیلی نامناسب
      </p>
      <h6 style={{ fontWeight: "bold" }} className="pe-2 my-3"> - سبک فرزندپروری‌تان را بشناسید</h6>
      <p className="border-end border-3 pe-4">
        با آزمون سبک فرزندپروری بامریند می‌توانید درک دقیقی از روش تربیتی خود
        پیدا کرده و در صورت نیاز، تغییرات مثبتی ایجاد کنید.
      </p>
    </section>,
  ];

  return (
    <>
      {/* <NavbarTop /> */}

      <div className="container py-3">
        <h5 className="fw-bold mb-4">
          کدام سبک فرزندپروری آینده بهتری برای کودکتان می‌سازد؟
        </h5>
        <div className="row pt-3">
          {columns.map((content, i) => (
            <div className="col-md-4" key={i}>
              {content}
            </div>
          ))}
        </div>
        <div className="text-center mt-3">
          <Link
            href="https://www.braintest.ir"
            className="site-link text-decoration-none"
            target="_blank"
            rel="noopener noreferrer"
          >
            www.braintest.ir
          </Link>
        </div>
      </div>
    </>
  );
}

export default Article;