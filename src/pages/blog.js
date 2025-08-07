import Link from "next/link";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import "@/app/globals.css"
import { useRouter } from "next/navigation";
import { AiFillHome } from "react-icons/ai";

const Blog = () => {
    const router = useRouter();
  
  return (
    <section className="bg m-4 rounded-3" dir="rtl">
      {/* دکمه خانه شناور */}
            <button
              onClick={() => router.push("/")}
              className="position-fixed d-flex justify-content-center align-items-center"
              style={{
                top: "70px",
                right: "36px",
                width: "55px",
                height: "55px",
                borderRadius: "50%",
                border: "2px solid #666",
                backgroundColor: "#fff",
                zIndex: 1050,
                boxShadow: "0 0 10px rgba(0,0,0,0.1)",
                cursor: "pointer",
              }}
              aria-label="خانه"
            >
                    <AiFillHome size={24} />
            </button>
      <div className="container">
        <div className="row g-4 align-items-center pt-3 mb-4 mt-4 pb-5">
          <div className="col-md-12" style={{ paddingLeft: "4rem" }}>
            <h4 className="fw-bold text-center pb-4">مجله شناخت ذهن</h4>
            {/* <hr className="pb-4 mx-auto" style={{width: "200px", border: "none"}} /> */}
          </div>
          <div className="journal col-md-12 px-0 mx-0">
            <div className="row g-0 bottom m-0">
              <div className="col-md-9 mb-2">
                <div
                  className="card card-p shadow d-flex flex-row-reverse p-0"
                  style={{ height: "180px" }}
                >
 
                  <div className="p-3 d-flex flex-column has-image justify-content-between w-100 text-end">
                    <div>
                      <h6 className="card-title mb-2">
                        سبک‌های فرزندپروری و نقش آن‌ها در شکل‌گیری شخصیت و رفتار
                        کودک
                      </h6>
                      <p className="card-text small text-muted txt">
                        محققان اظهار کرده‌اند که بین سبک‌های فرزندپروری و
                        تأثیراتی که این سبک‌ها بر کودکان می‌گذارد، پیوندهایی
                        وجود دارد. و همچنین معتقدند که بر رفتار آنها در بزرگسالی
                        نیز تاثیر می‌گذارد.
                      </p>
                    </div>

                    <div className="d-flex justify-content-between align-items-center flex-wrap">
 
                      <span
                        className="d-flex align-items-center text-muted"
                        style={{ fontSize: "0.9rem", whiteSpace: "nowrap" }}
                      >
                        <i className="bi bi-clock me-1 ms-1 pt-1"></i>۴ دقیقه
                      </span>

 
                      <Link
                        href="/parentTitle"
                        className="btn btn-primary btn-sm text-nowrap"
                        style={{ whiteSpace: "nowrap" }}
                      >
                        مشاهده مقاله
                      </Link>
                    </div>
                  </div>

 
                  <div
                    className="d-flex align-items-center pe-2"
                    style={{ width: "200px", justifyContent: "center" }}
                  >
                    <img  loading="lazy"
                      src="/assets/Images/006.jpeg"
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
                  className="card card-p shadow bg-card d-flex flex-row-reverse p-0"
                  style={{ height: "180px", backgroundColor: "#84a98c" }}
                >
 
                  <div className="p-3 d-flex flex-column justify-content-between card-white w-100 text-end">
                    <div>
                      <h6 className="card-title mb-2">
                        روان‌شناسی عشق؛ چرا عاشق می‌شویم و چگونه عاشق می‌مانیم؟
                      </h6>
                      <p className="card-text small text-muted txt">
                        عشق فراتر از احساسات رمانتیک است؛ یک نیروی پیچیده
                        روان‌شناختی که عمیقاً بر روح و روان فرد تاثیر می‌گذارد.
                      </p>
                    </div>
                    <div className="d-flex justify-content-between align-items-center">
 
                      <span
                        className="card-i"
                        style={{ fontSize: "0.9rem" }}
                      >
                        <i className="card-i bi bi-clock pt-1"></i> ۴ دقیقه
                      </span>
                      <Link
                        href="/2"
                        className="btn btn-primary bg-light btn-sm btn-white"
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
              <div className="col-md-4 has-image g-0">
                <div className="card card-p shadow mb-4 pb-2">
                  <img  loading="lazy"
                    src="/assets/Images/005.jpeg"
                    className="card-img-top p-2"
                    alt="..."
                  />
                  <div className="card-body pb-4" style={{height:"240px"}}>
                    <h6 className="card-title">
                      افسردگی چیست؟ علائم، نحوه تشخیص و روش‌های موثر درمان
                    </h6>
                    <p className="card-text txt">
                      اختلال افسردگی اساسی یک اختلال روانی شایع و جدی است که بر
                      احساس، تفکر، عمل و درک شما از جهان تأثیر منفی می‌گذارد.
                      طبق یک نظرسنجی جهاني در سال 2023، تقریباً از هر ده
                      بزرگسال، سه نفر (29٪) و ...
                    </p>
                    <div className="d-flex justify-content-between align-items-center">
 
                      <span
                        className="text-muted"
                        style={{ fontSize: "0.9rem" }}
                      >
                        <i className="bi bi-clock pt-1"></i> ۴ دقیقه
                      </span>
                      <Link href="/3" className="btn btn-primary btn-sm">
                        مشاهده مقاله
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-4 has-image g-0">
                <div className="card card-p shadow mb-4 pb-2">
                  <img  loading="lazy"
                    src="/assets/Images/part-6.jpeg"
                    className="card-img-top p-2"
                    alt="..."
                  />
                  <div className="card-body pb-4">
                    <h6 className="card-title">
                      چگونه در زندگی روزمره احساس شادی و رضایت بیشتری کنیم؟
                    </h6>
                    <p className="card-text txt">
                      آیا تا به حال از خود پرسیده‌اید که چرا بعضی از افراد
                      به‌طور مداوم احساس رضایت و شادی می‌کنند در حالی که دیگران
                      به‌دنبال خوشبختی می‌گردند؟ پاسخ به این پرسش ممکن است در
                      عمق نیازهای اساسی انسانی نهفته باشد.
                    </p>
                    <div className="d-flex justify-content-between align-items-center">
 
                      <span
                        className="text-muted"
                        style={{ fontSize: "0.9rem" }}
                      >
                        <i className="bi bi-clock pt-1"></i> ۴ دقیقه
                      </span>
                      <Link href="/4" className="btn btn-primary btn-sm">
                        مشاهده مقاله
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-4 has-image g-0">
                <div className="card card-p shadow mb-4 pb-2">
                  <img  loading="lazy"
                    src="/assets/Images/003.png"
                    className="card-img-top p-2"
                    alt="..."
                  />
                  <div className="card-body pb-4">
                    <h6 className="card-title">
                      ADHD در کودکان: علائم، تشخیص و بهترین روش‌های درمان
                    </h6>
                    <p className="card-text txt">
                      اختلال نقص توجه/ بیش‌فعالی (ADHD) یک اختلال عصبی رشدی است
                      که با الگوهای مداوم بی‌توجهی، بیش‌فعالی و تکانش‌گری مشخص
                      می‌شود. این بیماری بر عملکرد روزانه و کیفیت زندگی کودکان و
                      بزرگسالان تأثیر می‌گذارد.
                    </p>
                    <div className="d-flex justify-content-between align-items-center">
 
                      <span
                        className="text-muted"
                        style={{ fontSize: "0.9rem" }}
                      >
                        <i className="bi bi-clock pt-1"></i> ۴ دقیقه
                      </span>
                      <Link href="/5" className="btn btn-primary btn-sm">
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
                  className="card card-p bg-card shadow d-flex flex-row-reverse p-0"
                  style={{ height: "180px", backgroundColor: "#84a98c" }}
                >
 
                  <div className="p-3 d-flex flex-column justify-content-between card-white w-100 text-end">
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
 
                      <span
                        className="card-i"
                        style={{ fontSize: "0.9rem" }}
                      >
                        <i className="card-i bi bi-clock pt-1"></i> ۴ دقیقه
                      </span>
                      <Link
                        href="/6"
                        className="btn btn-primary bg-light btn-sm btn-white"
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
 
                  <div className="p-3 d-flex flex-column has-image justify-content-between w-100 text-end">
                    <div>
                      <h6 className="card-title mb-2">
                        اوتیسم چیست و چگونه درمان می‌شود؟
                      </h6>
                      <p className="card-text small text-muted txt">
                        اختلال طیف اوتیسم (ASD) یک اختلال رشد عصبی است که
                        معمولاً در سال‌های اول کودکی تشخیص داده می‌شود و بر نحوه
                        تعامل فرد با دیگران تأثیر می‌گذارد.
                      </p>
                    </div>

                    <div className="d-flex justify-content-between align-items-center flex-wrap">
 
                      <span
                        className="d-flex align-items-center text-muted"
                        style={{ fontSize: "0.9rem", whiteSpace: "nowrap" }}
                      >
                        <i className="bi bi-clock me-1 mt-1 ps-1"></i>۴ دقیقه
                      </span>

 
                      <Link
                        href="/7"
                        className="btn btn-primary btn-sm text-nowrap"
                        style={{ whiteSpace: "nowrap" }}
                      >
                        مشاهده مقاله
                      </Link>
                    </div>
                  </div>

 
                  <div
                    className="d-flex align-items-center pe-2"
                    style={{ width: "200px", justifyContent: "center" }}
                  >
                    <img  loading="lazy"
                      src="/assets/Images/0006.jpeg"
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

            <div
              className="row"
              style={{ paddingRight: "1rem", paddingLeft: "1rem" }}
            >
              <div className="col-md-4 has-image g-0">
                <div className="card card-p shadow mb-4 pb-2">
                  <img  loading="lazy"
                    src="/assets/Images/image (8).webp"
                    className="card-img-top p-2"
                    alt="..."
                  />
                  <div className="card-body pb-4" style={{height: "200px"}}>
                    <h6 className="card-title">
                    از حرف تا تفاهم: مسیر رضایت در روابط زناشویی
                    </h6>
                    <p className="card-text txt">
                    رضایت زناشویی نقش مهمی در سلامت روان، کاهش استرس و بهبود کیفیت زندگی دارد. شناخت عوامل موثر بر این رضایت و راه‌های تقویت آن، می‌تواند به زوج‌ها کک کند رابطه‌ای سالم‌تر و شادتر بسازند.
                    </p>
                    <div className="d-flex justify-content-between align-items-center">
 
                      <span
                        className="text-muted"
                        style={{ fontSize: "0.9rem" }}
                      >
                        <i className="bi bi-clock pt-1"></i> ۴ دقیقه
                      </span>
                      <Link href="/marriage" className="btn btn-primary btn-sm">
                        مشاهده مقاله
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-4 has-image g-0">
                <div className="card card-p shadow mb-4 pb-2">
                  <img  loading="lazy"
                    src="/assets/Images/_a_highly_realistic_3d_animated_illustration_in_a_pastel_green_and_warm_cream_color_palette_depicti_gi6hs9ektupr0o2nwnw1_10.png"
                    className="card-img-top p-2"
                    alt="..."
                  />
                  <div className="card-body pb-4" style={{height: "200px"}}>
                    <h6 className="card-title">
                    افکار خودکشی؛ زنگ خطر خاموش ذهن
                    </h6>
                    <p className="card-text txt">
                    افکار خودکشی می‌توانند در اثر فشارهای روحی، مشکلات روانی یا بحران‌های احساسی شکل بگیرند. شناخت علت‌ها و نشانه‌ها، گامی مهم برای پیشگیری و حمایت از افراد آسیب‌پذیر است.
                    </p>
                    <div className="d-flex justify-content-between align-items-center">
 
                      <span
                        className="text-muted"
                        style={{ fontSize: "0.9rem" }}
                      >
                        <i className="bi bi-clock pt-1"></i> ۴ دقیقه
                      </span>
                      <Link href="/suicide" className="btn btn-primary btn-sm">
                        مشاهده مقاله
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-4 has-image g-0">
                <div className="card card-p shadow mb-4 pb-2">
                  <img  loading="lazy"
                    src="/assets/Images/IMG-20250629-WA0004.jpg"
                    className="card-img-top p-2"
                    alt="..."
                  />
                  <div className="card-body pb-4" style={{height:"200px"}}>
                    <h6 className="card-title">
                    راه پیدا کردن علاقه‌ خود در دنیای شغل‌ها
                    </h6>
                    <p className="card-text txt">
                    یافتن علاقه شغلی، مسیر حرفه‌ای افراد را هدفمند و پربار می‌کند. در این مطلب، روش‌های شناسایی این علاقه بررسی می‌شود.
                    </p>
                    <div className="d-flex justify-content-between align-items-center">
 
                      <span
                        className="text-muted"
                        style={{ fontSize: "0.9rem" }}
                      >
                        <i className="bi bi-clock pt-1"></i> ۴ دقیقه
                      </span>
                      <Link href="/interest" className="btn btn-primary btn-sm">
                        مشاهده مقاله
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="row g-0 bottom m-0">
              <div className="col-md-9 mb-2">
                <div
                  className="card card-p shadow d-flex flex-row-reverse p-0"
                  style={{ height: "180px" }}
                >
 
                  <div className="p-3 d-flex flex-column has-image justify-content-between w-100 text-end">
                    <div>
                      <h6 className="card-title mb-2">

زندگی در آغوش آرامش: خداحافظی با اضطراب مرگ
                      </h6>
                      <p className="card-text small text-muted txt">
                        اضطراب مرگ یا «تاناتوفوبیا» از رایج‌ترین ترس‌هایی است که می‌تواند زندگی ذهنی ما را تحت‌تأثیر قرار دهد. این اضطراب در هر سنی ظاهر می‌شود و ...
                      </p>
                    </div>

                    <div className="d-flex justify-content-between align-items-center flex-wrap">
 
                      <span
                        className="d-flex align-items-center text-muted"
                        style={{ fontSize: "0.9rem", whiteSpace: "nowrap" }}
                      >
                        <i className="bi bi-clock me-1 mt-1 ps-1"></i>۴ دقیقه
                      </span>

 
                      <Link
                        href="/death"
                        className="btn btn-primary btn-sm text-nowrap"
                        style={{ whiteSpace: "nowrap" }}
                      >
                        مشاهده مقاله
                      </Link>
                    </div>
                  </div>

 
                  <div
                    className="d-flex align-items-center pe-2"
                    style={{ width: "200px", justifyContent: "center" }}
                  >
                    <img  loading="lazy"
                      src="/assets/Images/IMG_4113.PNG"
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
                  className="card card-p shadow bg-card d-flex flex-row-reverse p-0"
                  style={{ height: "180px", backgroundColor: "#84a98c" }}
                >
 
                  <div className="p-3 d-flex flex-column justify-content-between card-white w-100 text-end">
                    <div>
                      <h6 className="card-title mb-2">
فهم و مواجهه با اضطراب ازدواج، راهی به سوی آرامش ذهنی
                      </h6>
                      <p className="card-text small text-muted txt">
                        ازدواج تصمیم بزرگی است که اعلب با ترس و نگرانی همراه است. این مقاله به بررسی ترس‌های رایج ...
                      </p>
                    </div>
                    <div className="d-flex justify-content-between align-items-center">
 
                      <span
                        className="card-i"
                        style={{ fontSize: "0.9rem" }}
                      >
                        <i className="card-i bi bi-clock pt-1"></i> ۴ دقیقه
                      </span>
                      <Link
                        href="/peace"
                        className="btn btn-primary bg-light btn-sm btn-white"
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
              <div className="col-md-4 has-image g-0">
                <div className="card card-p shadow mb-4 pb-2">
                  <img  loading="lazy"
                    src="/images/a_3d_pixar-style_illustration_showing_a_bright_curious_child_sitting_at_a_wooden_desk_filled_with_c_bv5b0802ymoeee267i6h_2.png"
                    className="card-img-top p-2"
                    alt="..."
                  />
                  <div className="card-body pb-4" style={{height: "200px"}}>
                    <h6 className="card-title">
چگونه هوش کودک خود را تقویت کنیم؟
                    </h6>
                    <p className="card-text txt">
هوش کودکان موضوعی مهم برای والدین و متخصصان است. این مقاله تعریف هوش، عوامل موثر بر آن، روش‌های تقویت و معرفی ابزاری کاربردی برای سنجش هوش کودکان را بررسی می‌کند
                    </p>
                    <div className="d-flex justify-content-between align-items-center">
 
                      <span
                        className="text-muted"
                        style={{ fontSize: "0.9rem" }}
                      >
                        <i className="bi bi-clock pt-1"></i> ۴ دقیقه
                      </span>
                      <Link href="/child" className="btn btn-primary btn-sm">
                        مشاهده مقاله
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-4 has-image g-0">
                <div className="card card-p shadow mb-4 pb-2">
                  <img  loading="lazy"
                    src="/assets/Images/IMG-20250629-WA0006.jpg"
                    className="card-img-top p-2"
                    alt="..."
                  />
                  <div className="card-body pb-4">
                    <h6 className="card-title">
تاثیر سن بر هوش و راهکار تقویت آن
                    </h6>
                    <p className="card-text txt">
                      هوش یک ویژگی متغیر است که با سن تغییر می‌کند، اما برخلاف تصور رایج، با فعالیت‌های ذهنی می‌توان آن را در بزرگسالی و سالمندی تقویت کرد. این مقاله سن و تمرین ذهنی در حفظ و بهبود هوش می‌پردازد.
                    </p>
                    <div className="d-flex justify-content-between align-items-center">
 
                      <span
                        className="text-muted"
                        style={{ fontSize: "0.9rem" }}
                      >
                        <i className="bi bi-clock pt-1"></i> ۴ دقیقه
                      </span>
                      <Link href="/brain" className="btn btn-primary btn-sm">
                        مشاهده مقاله
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-4 has-image g-0">
                <div className="card card-p shadow mb-4 pb-2">
                  <img  loading="lazy"
                    src="/assets/Images/IMG-20250629-WA0008.jpg"
                    className="card-img-top p-2"
                    alt="..."
                  />
                  <div className="card-body pb-4">
                    <h6 className="card-title">
تفاوت‌های هوش زن و مرد از زاویه علم: افسانه یا حقیقت؟
                    </h6>
                    <p className="card-text txt">
                      از گذشته تاکنون بحث‌های زیادی درباره تفاوت هوش زنان و مردان مطرح شده است، اما علم چه نظری دارد؟ در این مقاله با زبانی ساده، تفاوت‌های واقعی و ...
                    </p>
                    <div className="d-flex justify-content-between align-items-center">
 
                      <span
                        className="text-muted"
                        style={{ fontSize: "0.9rem" }}
                      >
                        <i className="bi bi-clock pt-1"></i> ۴ دقیقه
                      </span>
                      <Link href="/difference" className="btn btn-primary btn-sm">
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
                  className="card card-p bg-card shadow d-flex flex-row-reverse p-0"
                  style={{ height: "180px", backgroundColor: "#84a98c" }}
                >
 
                  <div className="p-3 d-flex flex-column justify-content-between card-white w-100 text-end">
                    <div>
                      <h6 className="card-title mb-2">

ویژگی‌های شخصیتی کارآفرینان موفق
                      </h6>
                      <p className="card-text small text-muted txt">


                        موفقیت در کارآفریعنی تا حد زیادی به ویژگی‌های شخصیتی بستگی دارد. این مقاله با نگاهی روانشناسانه،  ...
                      </p>
                    </div>
                    <div className="d-flex justify-content-between align-items-center">
 
                      <span
                        className="card-i"
                        style={{ fontSize: "0.9rem" }}
                      >
                        <i className="card-i bi bi-clock pt-1"></i> ۴ دقیقه
                      </span>
                      <Link
                        href="/entrepreneur"
                        className="btn btn-primary bg-light btn-sm btn-white"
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
 
                  <div className="p-3 d-flex flex-column has-image justify-content-between w-100 text-end">
                    <div>
                      <h6 className="card-title mb-2">
هوش هیجانی: کلید موفقیت در روابط و زندگی
                      </h6>
                      <p className="card-text small text-muted txt">
                        هوش هیجانی یعنی توانایی شناخت و مدیریت احساسات خود و دیگران. این مهارت کلیدی کمک می‌کند در موقعیت‌های چالش برانگیز با آرامش و تفکر عمل کنیم و ارتباطات بهتری بسازیم.
                      </p>
                    </div>

                    <div className="d-flex justify-content-between align-items-center flex-wrap">
 
                      <span
                        className="d-flex align-items-center text-muted"
                        style={{ fontSize: "0.9rem", whiteSpace: "nowrap" }}
                      >
                        <i className="bi bi-clock me-1 mt-1 ps-1"></i>۴ دقیقه
                      </span>

 
                      <Link
                        href="/emotion"
                        className="btn btn-primary btn-sm text-nowrap"
                        style={{ whiteSpace: "nowrap" }}
                      >
                        مشاهده مقاله
                      </Link>
                    </div>
                  </div>

 
                  <div
                    className="d-flex align-items-center pe-2"
                    style={{ width: "200px", justifyContent: "center" }}
                  >
                    <img  loading="lazy"
                      src="/assets/Images/image-3.webp"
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

            {/* <div
              className="row"
              style={{ paddingRight: "1rem", paddingLeft: "1rem" }}
            >
              <div className="col-md-4 has-image g-0">
                <div className="card card-p shadow mb-4 pb-2">
                  <img  loading="lazy"
                    src="/assets/Images/005.jpeg"
                    className="card-img-top p-2"
                    alt="..."
                  />
                  <div className="card-body pb-4">
                    <h6 className="card-title">
تعهد سازمانی چیست؟
                    </h6>
                    <p className="card-text txt">
تعهد سازمانی نشان‌دهنده علاقه و وفاداری کارکنان به سازمان است که نقش مهمی در انگیزه و موفقیت آن‌ها دارد. این مقاله به زبانی ساده مفهوم تعهد سازمانی و اهمیت آن را بررسی می‌کند.
                    </p>
                    <div className="d-flex justify-content-between align-items-center">
                      آیکون ساعت (Bootstrap Icons)
                      <span
                        className="text-muted"
                        style={{ fontSize: "0.9rem" }}
                      >
                        <i className="bi bi-clock pt-1"></i> ۴ دقیقه
                      </span>
                      <Link href="/organization" className="btn btn-primary btn-sm">
                        مشاهده مقاله
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-4 has-image g-0">
                <div className="card card-p shadow mb-4 pb-2">
                  <img  loading="lazy"
                    src="/assets/Images/part-6.jpeg"
                    className="card-img-top p-2"
                    alt="..."
                  />
                  <div className="card-body pb-4">
                    <h6 className="card-title">
از به تعویق انداختن کارها تا انجام به موقع
                    </h6>
                    <p className="card-text txt">
اهمال کاری یعنی به تعویق انداختن کارها که بهره‌وری را کم و استرس را زیاد می‌کند. این مقاله علل اهمال‌کاری، راهکارهای مقابله با آن و معرفی ابزاری برای سنجش ...
                    </p>
                    <div className="d-flex justify-content-between align-items-center">
 
                      <span
                        className="text-muted"
                        style={{ fontSize: "0.9rem" }}
                      >
                        <i className="bi bi-clock pt-1"></i> ۴ دقیقه
                      </span>
                      <Link href="/neglect" className="btn btn-primary btn-sm">
                        مشاهده مقاله
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-4 has-image g-0">
                <div className="card card-p shadow mb-4 pb-2">
                  <img  loading="lazy"
                    src="/assets/Images/003.png"
                    className="card-img-top p-2"
                    alt="..."
                  />
                  <div className="card-body pb-4">
                    <h6 className="card-title">
امید: نیروی محرکه‌ای برای زندگی بهتر و پرانرژی تر
                    </h6>
                    <p className="card-text txt">
امید به زندگی یعنی باور به آینده‌ای بهتر، حتی در سخت‌ترین شرایط. این نگرش مثبت، نیرویی برای ادامه مسیر، مقابله با چالش‌ها و بهبود سلامت روان و جسم است.
                    </p>
                    <div className="d-flex justify-content-between align-items-center">
 
                      <span
                        className="text-muted"
                        style={{ fontSize: "0.9rem" }}
                      >
                        <i className="bi bi-clock pt-1"></i> ۴ دقیقه
                      </span>
                      <Link href="/hope" className="btn btn-primary btn-sm">
                        مشاهده مقاله
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div> */}

            {/* <div className="row g-0 bottom m-0">
              <div className="col-md-9 mb-2">
                <div
                  className="card card-p shadow d-flex flex-row-reverse p-0"
                  style={{ height: "180px" }}
                >
 
                  <div className="p-3 d-flex flex-column has-image justify-content-between w-100 text-end">
                    <div>
                      <h6 className="card-title mb-2">
تاثیرات هوش مصنوعی بر زندگی انسان                      </h6>
                      <p className="card-text small text-muted txt">
هوش مصنوعی فقط یک فناوری نیست؛ تأثیر آن بر ذهن، احساسات و رفتار انسان‌ عمیق‌تر از آن چیزی است که تصور می‌کنیم. این مقاله به بررسی اثرات روانشناختی AI بر زندگی ما می‌پردازد.
                      </p>
                    </div>

                    <div className="d-flex justify-content-between align-items-center flex-wrap">
 
                      <span
                        className="d-flex align-items-center text-muted"
                        style={{ fontSize: "0.9rem", whiteSpace: "nowrap" }}
                      >
                        <i className="bi bi-clock me-1 mt-1 ps-1"></i>۴ دقیقه
                      </span>

 
                      <Link
                        href="/ai"
                        className="btn btn-primary btn-sm text-nowrap"
                        style={{ whiteSpace: "nowrap" }}
                      >
                        مشاهده مقاله
                      </Link>
                    </div>
                  </div>

 
                  <div
                    className="d-flex align-items-center pe-2"
                    style={{ width: "200px", justifyContent: "center" }}
                  >
                    <img  loading="lazy"
                      src="/assets/Images/006.jpeg"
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
                  className="card card-p shadow bg-card d-flex flex-row-reverse p-0"
                  style={{ height: "180px", backgroundColor: "#84a98c" }}
                >
 
                  <div className="p-3 d-flex flex-column justify-content-between card-white w-100 text-end">
                    <div>
                      <h6 className="card-title mb-2">
از دل تنهایی تا آغوش ارتباط؛ سفر به‌سوی حال بهتر
                      </h6>
                      <p className="card-text small text-muted txt">
احساس تنهایی تجربه‌ای رایج اما گذراست. این مقاله با ارائه راهکارهای کاربردی، به شما کمک می‌کند تا ...
                      </p>
                    </div>
                    <div className="d-flex justify-content-between align-items-center">
 
                      <span
                        className="card-i"
                        style={{ fontSize: "0.9rem" }}
                      >
                        <i className="card-i bi bi-clock pt-1"></i> ۴ دقیقه
                      </span>
                      <Link
                        href="/loneliness"
                        className="btn btn-primary bg-light btn-sm btn-white"
                        style={{ color: "#84a98c" }}
                      >
                        مشاهده مقاله
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div> */}

            {/* <div
              className="row"
              style={{ paddingRight: "1rem", paddingLeft: "1rem" }}
            >
              <div className="col-md-4 has-image g-0">
                <div className="card card-p shadow mb-4 pb-2">
                  <img  loading="lazy"
                    src="/assets/Images/005.jpeg"
                    className="card-img-top p-2"
                    alt="..."
                  />
                  <div className="card-body pb-4">
                    <h6 className="card-title">
آیا فقط ریاضی‌دان‌ها باهوش‌اند؟ نگاهی به انواع هوش!
                    </h6>
                    <p className="card-text txt">
هوش تنها به یک مهارت محدود نیست؛ هر کسی می‌تواند در زمینه‌ای خاص باهوش باشد. شناخت انواع هوش، راهی برای کشف ...
                    </p>
                    <div className="d-flex justify-content-between align-items-center">
 
                      <span
                        className="text-muted"
                        style={{ fontSize: "0.9rem" }}
                      >
                        <i className="bi bi-clock pt-1"></i> ۴ دقیقه
                      </span>
                      <Link href="/8" className="btn btn-primary btn-sm">
                        مشاهده مقاله
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-4 has-image g-0">
                <div className="card card-p shadow mb-4 pb-2">
                  <img  loading="lazy"
                    src="/assets/Images/part-6.jpeg"
                    className="card-img-top p-2"
                    alt="..."
                  />
                  <div className="card-body pb-4" style={{height:"180px"}}>
                    <h6 className="card-title">
اضطراب چیست؟ علائم، دلایل و موثرترین روش‌های درمان
                    </h6>
                    <p className="card-text txt">
اضطراب حالتی روانی است که از نگرانی تا ترس شدید را دربر می‌گیرد. در این مقاله، با علل و راه‌های درمان آن آشنا می‌شوید.
                    </p>
                    <div className="d-flex justify-content-between align-items-center">
 
                      <span
                        className="text-muted"
                        style={{ fontSize: "0.9rem" }}
                      >
                        <i className="bi bi-clock pt-1"></i> ۴ دقیقه
                      </span>
                      <Link href="/anxiety" className="btn btn-primary btn-sm">
                        مشاهده مقاله
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-4 has-image g-0">
                <div className="card card-p shadow mb-4 pb-2">
                  <img  loading="lazy"
                    src="/assets/Images/003.png"
                    className="card-img-top p-2"
                    alt="..."
                  />
                  <div className="card-body pb-4">
                    <h6 className="card-title">
چطوری از کارت لذت ببری؟ رازهای رضایت شغلی ساده و واقعی
                    </h6>
                    <p className="card-text txt">
رضایت شغلی فراتر از محل کار است؛ وقتی از کارت راضی باشی، زندگی شخصی‌ات هم بهتر می‌شود. در این مقاله ...
                    </p>
                    <div className="d-flex justify-content-between align-items-center">
 
                      <span
                        className="text-muted"
                        style={{ fontSize: "0.9rem" }}
                      >
                        <i className="bi bi-clock pt-1"></i> ۴ دقیقه
                      </span>
                      <Link href="/satisfaction" className="btn btn-primary btn-sm">
                        مشاهده مقاله
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div> */}
{/* 
            <div
              className="row"
              style={{ paddingRight: "1rem", paddingLeft: "1rem" }}
            >
              <div className="col-md-3 mb-4 g-0">
                <div
                  className="card card-p bg-card shadow d-flex flex-row-reverse p-0"
                  style={{ height: "180px", backgroundColor: "#84a98c" }}
                >
 
                  <div className="p-3 d-flex flex-column justify-content-between card-white w-100 text-end">
                    <div>
                      <h6 className="card-title mb-2">
چگونه عزت نفس خود را بسازیم و حفظ کنیم؟
                      </h6>
                      <p className="card-text small text-muted txt">
عزت نفس یعنی احساس ارزشمندی که تأثیر مستقیم روی موفقیت، سلامت روان و روابط ما دارد.
                      </p>
                    </div>
                    <div className="d-flex justify-content-between align-items-center">
 
                      <span
                        className="card-i"
                        style={{ fontSize: "0.9rem" }}
                      >
                        <i className="card-i bi bi-clock pt-1"></i> ۴ دقیقه
                      </span>
                      <Link
                        href="/selfEsteem"
                        className="btn btn-primary bg-light btn-sm btn-white"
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
 
                  <div className="p-3 d-flex flex-column has-image justify-content-between w-100 text-end">
                    <div>
                      <h6 className="card-title mb-2">
راز آرامش درون: معنویت و تاثیر شگفت‌انگیز آن بر سلامت روان
                      </h6>
                      <p className="card-text small text-muted txt">
معنویت یعنی ارتباط عمیق با درون و پیرامون برای یافتن معنا و هدفی فراتر از خود که زندگی را معنادار و متعادل می‌کند.
                      </p>
                    </div>

                    <div className="d-flex justify-content-between align-items-center flex-wrap">
 
                      <span
                        className="d-flex align-items-center text-muted"
                        style={{ fontSize: "0.9rem", whiteSpace: "nowrap" }}
                      >
                        <i className="bi bi-clock me-1 mt-1 ps-1"></i>۴ دقیقه
                      </span>

 
                      <Link
                        href="/spirituality"
                        className="btn btn-primary btn-sm text-nowrap"
                        style={{ whiteSpace: "nowrap" }}
                      >
                        مشاهده مقاله
                      </Link>
                    </div>
                  </div>

 
                  <div
                    className="d-flex align-items-center pe-2"
                    style={{ width: "200px", justifyContent: "center" }}
                  >
                    <img  loading="lazy"
                      src="/assets/Images/0006.jpeg"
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
            </div> */}

            
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;
