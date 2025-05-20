import React from "react";
import { Link } from "react-router-dom";

const Journal = () => {
  return (
   <section className="bg m-4 rounded-3">
             <div className="container">
               <div className="row g-4 align-items-center pt-3 mb-4 pb-5">
                 <div className="col-md-12" style={{ paddingLeft: "4rem" }}>
                   <h4 className="fw-bold pb-4">مجله شناخت ذهن</h4>
                 </div>
                 <div className="journal col-md-12 px-0 mx-0">
                   <div className="row g-0 bottom m-0">
                     <div className="col-md-9 mb-2">
                       <div
                         className="card card-p shadow d-flex flex-row-reverse p-0"
                         style={{ height: "180px" }}
                       >
                         {/* <!-- متن و دکمه سمت چپ --> */}
                         <div className="p-3 d-flex flex-column justify-content-between w-100 text-end">
                           <div>
                             <h6 className="card-title mb-2">
                               سبک‌های فرزندپروری و نقش آن‌ها در شکل‌گیری شخصیت و
                               رفتار کودک
                             </h6>
                             <p className="card-text small text-muted txt">
                               محققان اظهار کرده‌اند که بین سبک‌های فرزندپروری و
                               تأثیراتی که این سبک‌ها بر کودکان می‌گذارد، پیوندهایی
                               وجود دارد. و همچنین معتقدند که بر رفتار آنها در
                               بزرگسالی نیز تاثیر می‌گذارد.{" "}
                             </p>
                           </div>
                           <div className="d-flex justify-content-between align-items-center">
                             {/* <!-- آیکون ساعت (Bootstrap Icons) --> */}
                             <span
                               className="text-muted"
                               style={{ fontSize: "0.9rem" }}
                             >
                               <i className="bi bi-clock"></i> ۴ دقیقه
                             </span>
                             <Link href="#" className="btn btn-primary btn-sm">
                               مشاهده مقاله
                             </Link>
                           </div>
                         </div>
                         {/* <!-- عکس سمت راست --> */}
                         <div
                           className="d-flex align-items-center pe-2"
                           style={{ width: "200px", justifyContent: "center" }}
                         >
                           <img
                             src="./assets/Images/006.jpeg"
                             alt="..."
                             style={{
                               width: "150px",
                               height: "90%",
                               objectFit: "cover",
                               borderRadius: "10px",
                             }}
                           />
                         </div>
                       </div>
                     </div>
                     <div className="col-md-3 mb-4">
                       <div
                         className="card card-p shadow d-flex flex-row-reverse p-0"
                         style={{ height: "180px", backgroundColor: "#84a98c" }}
                       >
                         {/* <!-- متن و دکمه سمت چپ --> */}
                         <div className="p-3 d-flex flex-column justify-content-between w-100 text-end">
                           <div>
                             <h6 className="card-title mb-2">
                               روان‌شناسی عشق؛ چرا عاشق می‌شویم و چگونه عاشق
                               می‌مانیم؟
                             </h6>
                             <p className="card-text small text-muted txt">
                               عشق فراتر از احساسات رمانتیک است؛ یک نیروی پیچیده
                               روان‌شناختی که عمیقاً بر روح و روان فرد تاثیر
                               می‌گذارد.
                             </p>
                           </div>
                           <div className="d-flex justify-content-between align-items-center">
                             {/* <!-- آیکون ساعت (Bootstrap Icons) --> */}
                             <span
                               className="text-muted"
                               style={{ fontSize: "0.9rem" }}
                             >
                               <i className="bi bi-clock"></i> ۴ دقیقه
                             </span>
                             <Link
                               href="#"
                               className="btn btn-primary bg-light btn-sm"
                               style={{ color: "#84a98c" }}
                             >
                               مشاهده مقاله
                             </Link>
                           </div>
                         </div>
                       </div>
                     </div>
                   </div>
   
                   <div
                     className="row"
                     style={{ paddingRight: "1rem", paddingLeft: "1rem" }}
                   >
                     <div className="col-md-4 g-0">
                       <div className="card card-p shadow mb-3 pb-1">
                         <img
                           src="./assets/Images/005.jpeg"
                           className="card-img-top p-2"
                           style={{ fontSize: "14rem" }}
                           alt="..."
                         />
                         <div className="card-body">
                           <h6 className="card-title">
                             افسردگی چیست؟ علائم، نحوه تشخیص و روش‌های موثر درمان
                           </h6>
                           <p className="card-text txt">
                             اختلال افسردگی اساسی یک اختلال روانی شایع و جدی است که
                             بر احساس، تفکر، عمل و درک شما از جهان تأثیر منفی
                             می‌گذارد. طبق یک نظرسنجی جهاني در سال 2023، تقریباً از
                             هر ده بزرگسال، سه نفر (29٪) و ...
                           </p>
                           <div className="d-flex justify-content-between align-items-center">
                             {/* <!-- آیکون ساعت (Bootstrap Icons) --> */}
                             <span
                               className="text-muted"
                               style={{ fontSize: "0.9rem" }}
                             >
                               <i className="bi bi-clock"></i> ۴ دقیقه
                             </span>
                             <Link href="#" className="btn btn-primary btn-sm">
                               مشاهده مقاله
                             </Link>
                           </div>
                         </div>
                       </div>
                     </div>
   
                     <div className="col-md-4 g-0">
                       <div className="card card-p pb-2">
                         <img
                           src="./assets/Images/part-6.jpeg"
                           className="card-img-top p-2"
                           style={{ fontSize: "14rem" }}
                           alt="..."
                         />
                         <div className="card-body">
                           <h6 className="card-title">
                             چگونه در زندگی روزمره احساس شادی و رضایت بیشتری کنیم؟
                           </h6>
                           <p className="card-text txt">
                             آیا تا به حال از خود پرسیده‌اید که چرا بعضی از افراد
                             به‌طور مداوم احساس رضایت و شادی می‌کنند در حالی که
                             دیگران به‌دنبال خوشبختی می‌گردند؟ پاسخ به این پرسش
                             ممکن است در عمق نیازهای اساسی انسانی نهفته باشد.
                           </p>
                           <div className="d-flex justify-content-between align-items-center">
                             {/* <!-- آیکون ساعت (Bootstrap Icons) --> */}
                             <span
                               className="text-muted"
                               style={{ fontSize: "0.9rem" }}
                             >
                               <i className="bi bi-clock"></i> ۴ دقیقه
                             </span>
                             <Link href="#" className="btn btn-primary btn-sm">
                               مشاهده مقاله
                             </Link>
                           </div>
                         </div>
                       </div>
                     </div>
                     <div className="col-md-4 g-0">
                       <div className="card card-p shadow mb-4 pb-2">
                         <img
                           src="./assets/Images/003.png"
                           className="card-img-top p-2"
                          //  style={{ height: "14rem", width: "20rem" }}
                           alt="..."
                         />
                         <div className="card-body pb-4">
                           <h6 className="card-title">
                             ADHD در کودکان: علائم، تشخیص و بهترین روش‌های درمان
                           </h6>
                           <p className="card-text txt">
                             اختلال نقص توجه/ بیش‌فعالی (ADHD) یک اختلال عصبی رشدی
                             است که با الگوهای مداوم بی‌توجهی، بیش‌فعالی و
                             تکانش‌گری مشخص می‌شود. این بیماری بر عملکرد روزانه و
                             کیفیت زندگی کودکان و بزرگسالان تأثیر می‌گذارد.
                           </p>
                           <div className="d-flex justify-content-between align-items-center">
                             {/* <!-- آیکون ساعت (Bootstrap Icons) --> */}
                             <span
                               className="text-muted"
                               style={{ fontSize: "0.9rem" }}
                             >
                               <i className="bi bi-clock"></i> ۴ دقیقه
                             </span>
                             <Link href="#" className="btn btn-primary btn-sm">
                               مشاهده مقاله
                             </Link>
                           </div>
                         </div>
                       </div>
                     </div>
                   </div>
   
                   <div
                     className="row"
                     style={{ paddingRight: "1rem", paddingLeft: "1rem" }}
                   >
                     <div className="col-md-3 mb-4 g-0">
                       <div
                         className="card card-p shadow d-flex flex-row-reverse p-0"
                         style={{ height: "180px", backgroundColor: "#84a98c" }}
                       >
                         {/* <!-- متن و دکمه سمت چپ --> */}
                         <div className="p-3 d-flex flex-column justify-content-between w-100 text-end">
                           <div>
                             <h6 className="card-title mb-2">
                               ضرورت شناسایی اختلالات شخصیت در درمان‌های روانشناختی
                             </h6>
                             <p className="card-text small text-muted txt">
                               تشخیص به‌موقع اختلالات شخصیت برای جلوگیری از تأثیرات
                               منفی آن‌ها بر زندگی فردی و اجتماعی ضروری است.
                             </p>
                           </div>
                           <div className="d-flex justify-content-between align-items-center">
                             {/* <!-- آیکون ساعت (Bootstrap Icons) --> */}
                             <span
                               className="text-muted"
                               style={{ fontSize: "0.9rem" }}
                             >
                               <i className="bi bi-clock"></i> ۴ دقیقه
                             </span>
                             <Link
                               href="#"
                               className="btn btn-primary bg-light btn-sm"
                               style={{ color: "#84a98c" }}
                             >
                               مشاهده مقاله
                             </Link>
                           </div>
                         </div>
                       </div>
                     </div>
   
                     <div className="col-md-9 mb-4 g-0">
                       <div
                         className="card card-p shadow d-flex flex-row-reverse p-0"
                         style={{ height: "180px" }}
                       >
                         {/* <!-- متن و دکمه سمت چپ --> */}
                         <div className="p-3 d-flex flex-column justify-content-between w-100 text-end">
                           <div>
                             <h6 className="card-title mb-2">
                               اوتیسم چیست و چگونه درمان می‌شود؟
                             </h6>
                             <p className="card-text small text-muted txt">
                               اختلال طیف اوتیسم (ASD) یک اختلال عصبی-رشدی است که
                               با تغییرات چشمگیر در تعاملات اجتماعی، ارتباطات و
                               رفتارهای تکراری و محدود مشخص می‌شود. این اختلال که
                               به‌طور معمول در سال‌های ابتدایی زندگی تشخیص داده
                               می‌شود ...
                             </p>
                           </div>
                           <div className="d-flex justify-content-between align-items-center">
                             {/* <!-- آیکون ساعت (Bootstrap Icons) --> */}
                             <span
                               className="text-muted"
                               style={{ fontSize: "0.9rem" }}
                             >
                               <i className="bi bi-clock"></i> ۴ دقیقه
                             </span>
                             <Link href="#" className="btn btn-primary btn-sm">
                               مشاهده مقاله
                             </Link>
                           </div>
                         </div>
                         {/* <!-- عکس سمت راست --> */}
                         <div
                           className="d-flex align-items-center pe-2"
                           style={{
                             width: "200px",
                             display: "flex",
                             justifyContent: "center",
                           }}
                         >
                           <img
                             src="./assets/Images/006.jpg"
                             alt="..."
                             style={{
                               width: "150px",
                               height: "90%",
                               objectFit: "cover",
                               borderRadius: "10px",
                             }}
                           />
                         </div>
                       </div>
                     </div>
                   </div>
                 </div>
               </div>
             </div>
           </section>
  );
};

export default Journal;
