import React from "react";
import { FiPhone } from "react-icons/fi";
import { FaHourglassHalf } from "react-icons/fa";
import Link from "next/link";

function Article() {
  const columns = [
    // ستون 1
<React.Fragment key="column1">

      <p className="fst-italic text-secondary border-start border-3 ps-3 my-3 text-end">
هوش مجموعه‌ای از توانایی‌های ذهنی برای حل مسئله، یادگیری سریع و واکنش به محیط است. انواع هوش شامل کلامی، منطقی، فضایی، موسیقایی، حرکتی، اجتماعی و هیجانی هستند که هر کدام در موفقیت‌های مختلف زندگی نقش دارند.
      </p>
      <section id="section1" tabIndex={-1} className="text-end ps-4">
        <h6 style={{ fontWeight: "bold" }} className="mb-2">
- عوامل مؤثر بر رشد هوش کودکان
        </h6>
        <p>
<strong>ژنتیک و وراثت:</strong> پایه‌ی اولیه هوش، اما نه قطعی.<br />
<strong>محیط تربیتی:</strong> بازی، کتاب، گفتگو و موسیقی باعث تقویت هوش می‌شوند.<br />
<strong>تغذیه مناسب:</strong> مواد مغذی مثل امگا۳ و ویتامین‌ها برای رشد مغز ضروری‌اند.<br />
<strong>تعاملات اجتماعی:</strong> تعامل با دیگران، هوش هیجانی و اجتماعی را تقویت می‌کند.<br />
<strong>بازی و فعالیت بدنی:</strong> به رشد ذهنی و خلاقیت کودک کمک می‌کند.<br />
        </p>

      </section>
      </React.Fragment>,
    // ستون 2
    <section key="column2" id="section1" tabIndex={-1} className="text-end">
      

      <h6 style={{ fontWeight: "bold" }} className="mb-2">
- راه‌های افزایش هوش کودکان
      </h6>

      <p>
     <strong>بازی‌های فکری:</strong> مثل شطرنج و پازل برای تقویت تحلیل و حل مسئله<br />
<strong>مطالعه و قصه‌گویی:</strong> تقویت تخیل، زبان و درک مفهومی<br />
<strong>یادگیری زبان دوم:</strong> بهبود تمرکز، حافظه و توانایی شناختی<br />
<strong>آموزش موسیقی:</strong> تقویت هوش موسیقایی و مهارت‌های ذهنی<br />
<strong>تشویق به کنجکاوی:</strong> پرسش و کشف پاسخ باعث تقویت تفکر انتقادی می‌شود<br />
<strong>فعالیت‌های هنری:</strong> کمک به بروز خلاقیت از طریق نقاشی، کاردستی و هنر<br />

      </p>

       <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">
- آزمون‌های معتبر هوش کودکان
      </h6>
       <p className="border-end border-3">
<strong>ریون:</strong> ارزیابی هوش غیرکلامی و منطق تصویری<br />
<strong>وکسلر (WISC):</strong> سنجش هوش کلی در بخش‌های کلامی و عملی<br />


        </p>
    </section>,
    // ستون 3
    <section key="column3" id="section2" tabIndex={-1} className="text-end">
     
    <p className="border-end border-3 pe-4">
        
       <strong>استنفورد-بینه:</strong> بررسی جامع حافظه، استدلال و درک کلامی<br />
<strong>کوپ (KABC):</strong> تمرکز بر تفکر منطقی، حافظه و مشکلات یادگیری<br />
<strong>کاکس (CFIT):</strong> سنجش هوش بدون وابستگی فرهنگی یا زبانی<br />
      </p>

       <h6 style={{ fontWeight: "bold" }} className="mt-3 mb-2">
- نتیجه‌گیری
      </h6>
       <p className="border-end border-3">
هوش کودکان چندبعدی و قابل تقویت است. با ایجاد محیط یادگیری مناسب، بازی‌های مفید، تعاملات مثبت و ارزیابی‌های دقیق می‌توان به رشد ذهنی کودک کمک کرد. به یاد داشته باشید هر کودک مسیر رشد منحصر به‌فردی دارد.
        </p>
    </section>,
  ];

  return (
    <>

      <div className="container py-3">
        <h5 className="fw-bold mb-4">
هوش چیست؟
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