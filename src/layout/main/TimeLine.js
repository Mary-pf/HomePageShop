"use client";

const timelineItems = [
  {
    number: 1,
    id: "collapseOne",
    title: "نقشه مسیرشناس (استعدادیابی)",
    image: "/assets/Images/11.png",
    link: "tests/talent",
    text: "«مسیرشناس» با تحلیل‌های پیشرفته و هوش مصنوعی، ابزار حرفه‌ای شما برای شناسایی دقیق توانمندی‌ها و هدایت بهتر مراجعین است. با «مسیرشناس»، مسیر تحصیلی و شغلی مناسب را بر اساس استعدادها و علایق واقعی‌تان کشف کنید؛ آینده‌ای آگاهانه از همین‌جا آغاز می‌شود.",
  },
  {
    number: 2,
    id: "collapseTwo",
    title: "مسیر طلایی انتخاب رشته با شناخت دقیق استعدادها",
    image: "/assets/Images/99.png",
    link: "tests/job-personality",
    text: "با «مسیر شناخت - مسیر طلایی کنکور»، آینده‌ات را هوشمند انتخاب کن. برای اولین‌بار در ایران، انتخاب رشته‌ای مبتنی بر هوش مصنوعی بومی‌سازی‌شده و تحلیل علمی ۲۵۰ ساله جهانی، به شما کمک می‌کند تا استعدادها و علایق واقعی‌تان را شناسایی و بهترین مسیر تحصیلی را انتخاب کنید.",
  },
  {
    number: 3,
    id: "collapseThree",
    title: "نقشه ستاره‌ها: گزینش برترین استعدادها",
    image: "/assets/Images/022.png",
    link: "tests/organization-stars",
    text: 'آیا به دنبال شناسایی بهترین استعدادها برای سازمان‌تان هستید؟ با "مسیر شناخت: نیروی انسانی برتر"، به کمک هوش مصنوعی و روش‌های یادگیری عمیق، استعدادها و توانایی‌های واقعی افراد را کشف کنید...',
  },
  {
    number: 4,
    id: "collapseFour",
    title: "نقشه همسفر زندگی: مشاوره پیش از ازدواج",
    link: "/tests/life-companion",
    image: "/assets/Images/011.png",
    text: "«همسفر زندگی» به شما کمک می‌کند تا با استفاده از هوش مصنوعی و آزمون‌های معتبر روانشناختی، نقاط قوت و ضعف خود را شناسایی و به یک زندگی مشترک موفق‌تر گام بردارید.",
  },
  {
    number: 5,
    id: "collapseFive",
    title: "نقشه نخبگان فردا (گزینش مدارس - متوسطه اول)",
    link: "/tests/school-entrance-middle",
    image: "/assets/Images/66.png",
    text: "ابزار «نخبگان فردا» با استفاده از تست‌های روانشناسی و خودارزیابی، توانمندی‌های ذهنی، اجتماعی و عاطفی نوجوانان را شناسایی کرده و فرآیند انتخاب مدرسه را تسهیل می‌کند.",
  },
  {
    number: 6,
    id: "collapseSix",
    title: "نقشه نخبگان فردا (گزینش مدارس - متوسطه دوم)",
    image: "/assets/Images/55.png",
    link: "/tests/school_entrance_exam_9_to_10",
    text: "ابزار «نخبگان فردا» با استفاده از تست‌های روانشناسی و خودارزیابی، به شناسایی استعدادها و توانمندی‌های نوجوانان در ابعاد ذهنی، اجتماعی و عاطفی کمک می‌کند.",
  },
  {
    number: 7,
    id: "collapseSeven",
    title: "نقشه نخبگان فردا (گزینش مدارس - دبستان)",
    image: "/assets/Images/88.png",
    link: "/tests/school-entrance-primary",
    text: `                                        گزینش مدرسه ابتدایی برای والدین و مدارس یک چالش بزرگ است. ابزار «نخبگان فردا» با
                                        استفاده از
                                        تست‌های روانشناسی و خودارزیابی، به شناسایی استعدادها و ویژگی‌های ذهنی، اجتماعی و
                                        عاطفی کودکان
                                        کمک می‌کند و فرآیند انتخاب مدرسه را دقیق‌تر و آسان‌تر می‌سازد. 
`,
  },
  {
    number: 8,
    id: "collapseEight",
    title: "نقشه آینه خانواده (شناخت و پرورش روابط خانوادگی)",
    image: "/assets/Images/part-7.jpeg",
    link: "/tests/family-mirror",
    text: `آیا می‌خواهید روابط خانوادگی‌تان را بهبود دهید؟ «آینه خانواده» با استفاده از هوش مصنوعی و روان‌شناسی ۲۵۰ ساله، به شما کمک می‌کند تا ویژگی‌های منحصر‌به‌فرد خانواده‌تان را شناسایی کرده و الگوهای فرزندپروری و ارتباطات عاطفی را تقویت کنید، تا به یک خانواده همدل و موفق برسید.`,
  },
  {
    number: 9,
    id: "collapseNine",
    title: " کشف استعدادها در انتخاب:  رشته (پکیج دهم تا دوازدهم)نقشه آینده ساز",
    image: "/assets/Images/55.png",
    link: "/tests/study-path",
    text: "آیا به دنبال بهترین مسیر تحصیلی برای آینده‌ خود هستید؟ با «آینده‌ساز»، می‌توانید استعدادها و علایق واقعی‌تان را شناسایی کرده و از طریق آزمون‌های روانشناسی معتبر، شناخت دقیقی از توانایی‌هایتان پیدا کنید. این پلتفرم با استفاده از هوش مصنوعی و روش‌های یادگیری عمیق، شما را فراتر از انتخاب رشته هدایت کرده و به سمت آینده‌ای روشن و موفق می‌برد.",
  },
  {
    number: 10,
    id: "collapseTen",
    title: "نقشه سفر به دنیای عشق: کشف رازهای روابط عاطفی",
    image: "/assets/Images/part-2.jpeg",
    link: "/tests/love-journey",
    text: `                                        «سفر به دنیای عشق» نخستین تجربه آموزشی و عاطفی در ایران است که با استفاده از هوش
                                        مصنوعی و
                                        روش‌های یادگیری عمیق طراحی شده است. این پکیج با آزمون‌ها و فعالیت‌های روانشناختی
                                        معتبر به
                                        شما
                                        کمک می‌کند تا روابط عاطفی خود را بهتر درک کرده و مهارت‌های ارتباطی‌تان را تقویت
                                        کنید، گامی
                                        مؤثر
                                        به سوی روابط سالم‌تر و موفق‌تر. 
`,
  },
  {
    number: 11,
    id: "collapseEleven",
    title: "نقشه سفر به دنیای والدین: شناخت فرزندان",
    image: "/assets/Images/33.png",
    link: "/tests/parents-world",
    text: `                                        آیا می‌خواهید روابط خانوادگی‌تان را تقویت کنید؟ «شناخت والدین» نخستین پکیج در ایران
                                        است که
                                        با
                                        استفاده از هوش مصنوعی و آزمون‌های روانشناختی علمی، به بررسی دیدگاه‌ها، ارزش‌ها و
                                        سبک‌های
                                        ارتباطی
                                        فرزندان و والدین می‌پردازد. این مسیر شناخت، به شما کمک می‌کند تا با درک عمیق‌تری از
                                        والدین،
                                        روابط خانوادگی مستحکم‌تر و موثرتری بسازید.`,
  },
  {
    number: 12,
    id: "collapseTwelve",
    title: "نقشه شروع آگاهانه: آمادگی برای فرزندآوری",
    image: "/assets/Images/44.png",
    link: "/tests/conscious",
    text: `                                        آیا آماده ورود به دنیای فرزندآوری هستید؟ «شروع آگاهانه» با استفاده از هوش مصنوعی و
                                        ۲۵۰ سال
                                        علم
                                        روان‌شناسی، به والدین کمک می‌کند تا توانایی‌ها و مهارت‌های خود را شناسایی کرده و
                                        برای
                                        چالش‌های
                                        آینده آماده شوند. این پکیج با آزمون‌های روان‌شناختی و تربیتی، بینش عمیقی از نیازها و
                                        مسئولیت‌های
                                        والدین ارائه می‌دهد و گامی مطمئن به سوی والدینی آگاه و موفق است.
`,
  },
  {
    number: 13,
    id: "collapseThirteen",
    title: "نقشه راز فرزندان (تعامل والدین و فرزند) - بیش از 16 سال",
    image: "/assets/Images/part-4.jpeg",
    link: "/tests/parent-child-16plus",
    text: `                                        «راز فرزندان» با بهره‌گیری از هوش مصنوعی، به والدین کمک می‌کند تا از طریق آزمون‌های
                                        روانشناختی،
                                        شناختی عمیق از شخصیت و هیجانات فرزند خود پیدا کنند. این پکیج بومی‌شده و دقیق،
                                        راهکارهایی
                                        برای
                                        تقویت ارتباط والدین و رشد سالم فرزند ارائه می‌دهد و مخصوص نوجوانان 16 سال به بالا
                                        طراحی شده
                                        است.`,
  },
  {
    number: 14,
    id: "collapseFourteen",
    title: `                                    نقشه گام‌های مشترک (تعامل معلم و دانش‌آموز) - کوچکتر از ۱۳ سال`,
    image: "/assets/Images/part-1.jpeg",
    link: "/tests/teacher-student-under13",
    text: `                                        این نقشه شناختی با استفاده از آزمون‌های شخصیت و پرسشنامه‌های اختصاصی، راهکارهایی
                                        برای بهبود
                                        تعامل معلم با دانش‌آموز ارائه می‌دهد و به تقویت رابطه و رشد تحصیلی او کمک می‌کند.
                                        این پکیج
                                        برای
                                        دانش‌آموزان زیر ۱۳ سال طراحی شده و برای دانش‌آموزان ۱۳ سال و بزرگ‌تر نقشه شناخت
                                        مناسب آنان
                                        قابل
                                        استفاده است`,
  },
  {
    number: 15,
    id: "collapseFifteen",
    title: `                                    نقشه گام‌های مشترک (تعامل معلم و دانش‌آموز) - بزرگتر از ۱۳ سال
`,
    image: "/assets/Images/part-5.jpeg",
    link: "/tests/teacher_student_t",
    text: `                                        این نقشه شناختی با استفاده از آزمون‌های شخصیت و پرسشنامه‌های اختصاصی، راهکارهایی
                                        برای بهبود
                                        تعامل معلم با دانش‌آموز و تقویت رابطه و رشد تحصیلی او ارائه می‌دهد. این پکیج برای
                                        دانش‌آموزان ۱۳
                                        سال و بزرگ‌تر طراحی شده و برای دانش‌آموزان زیر ۱۳ سال نقشه شناخت متناسب با سن آنان
                                        موجود
                                        است.`,
  },
];

const TimeLine = () => {
  return (
    <>
      <h5 className="ms-4 text-center" style={{fontWeight: "bold"}}>نقشه‌های شناخت ذهنی</h5>
 <hr className="hr mx-auto"/>

      
      <section className="section timeline">
        <div className="section-title"></div>
        <div className="section-center timeline-center">
          <div className="accordion">
            {timelineItems.map((item) => (
              <article className="timeline-item" key={item.number}>
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id={`heading-${item.number}`}
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#collapse-${item.number}`}
                      aria-expanded="false"
                      aria-controls={`collapse-${item.number}`}
                    >
                      <span style={{fontSize:"19px"}}>
                      {item.title}
                      </span>
                    </button>
                  </h2>

                  <div
                    id={`collapse-${item.number}`}
                    className="accordion-collapse collapse"
                    aria-labelledby={`heading-${item.number}`}
                  >
                    <div className="accordion-body d-flex align-items-start justify-content-between gap-3 flex-nowrap timeline-content">
  {item.number % 2 !== 0 ? (
    <>
      {/* فرد - عکس سمت راست */}
      <div className="timeline-image">
        <img
          loading="lazy"
          src={item.image}
          alt=""
          className="rounded-circle"
          style={{
            width: "100px",
            height: "100px",
            objectFit: "cover",
            flexShrink: 0,
          }}
        />
      </div>
      <div>
        <p className="mb-2 timeline-text" style={{ fontSize: "16px" }}>
          {item.text}
        </p>
        <button
          className="btn btn-sm info-btn mt-2"
          onClick={() => (window.location.href = item.link)}
        >
          اطلاعات بیشتر
        </button>
      </div>
    </>
  ) : (
    <>
      {/* زوج - عکس سمت چپ */}
      <div>
        <p className="mb-2 timeline-text" style={{ fontSize: "16px" }}>
          {item.text}
        </p>
        <button
          className="btn btn-sm info-btn mt-2"
          onClick={() => (window.location.href = item.link)}
        >
          اطلاعات بیشتر
        </button>
      </div>
      <div className="timeline-image">
        <img
          loading="lazy"
          src={item.image}
          alt=""
          className="rounded-circle"
          style={{
            width: "100px",
            height: "100px",
            objectFit: "cover",
            flexShrink: 0,
          }}
        />
      </div>
    </>
  )}
</div>

                  </div>
                </div>
                <span className="number">{item.number}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

    </>
  );
};

export default TimeLine;