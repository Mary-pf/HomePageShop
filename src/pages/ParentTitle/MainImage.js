function MainImage() {
  return (
    <>
      <div className="main-image-container position-relative">
        <img  loading="lazy"
          src="/assets/Images/journal2.jpeg"
          alt="..."
          className="img-fluid w-100 main-img"
          style={{ maxHeight: "28rem", 
            // opacity: 0.8
           }}
        />

        {/* تایتل‌های روی عکس - کنار راست تصویر */}
        <div
          className="position-absolute top-50 translate-middle-y d-flex flex-column align-items-start"
          style={{ right: "2rem", gap: "0.5rem" }}
        >
          {/* سرتیتر اصلی */}
          <div className="fs-5 fw-bold mb-2">
            سفر آموزشی ما از اینجا آغاز می‌شود: 
          </div>

          {/* لینک‌های زیرمجموعه */}
          <a
            href="#section1"
            className="fs-6 text-decoration-none hover-underline text-dark"
          >
            - سبک‌های فرزندپروری در یک نگاه
          </a>
          <a
            href="#section2"
            className="fs-6 text-decoration-none hover-underline"
          >
            - فرزندپروری مقتدرانه | تعادل بین قاطعیت و مهربانی
          </a>
          <a
            href="#section3"
            className="fs-6 text-decoration-none hover-underline"
          >
            - فرزندپروری سهل‌گیرانه | آزادی بدون مرز
          </a>
          <a
            href="#section4"
            className="fs-6 text-decoration-none hover-underline"
          >
            - فرزندپروری بی‌تفاوت (غفلت‌گرا) | کم‌توجه، کم‌ارتباط
          </a>
        </div>
      </div>

      <hr style={{ borderTop: "1px solid #ccc", width: "100%" }} />
    </>
  );
}

export default MainImage;