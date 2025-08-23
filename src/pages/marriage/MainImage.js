import Link from "next/link";

function MainImage() {
  return (
    <>
      <div className="main-image-container position-relative">
        <img  loading="lazy"
          src="/images/WhatsApp Image 2025-08-07 at 9.42.42 AM.jpeg"
          alt="..."
          className="img-fluid w-100 main-img"
          style={{ maxHeight: "28rem", 
            // opacity: 0.8
           }}
        />

        {/* تایتل‌ها روی عکس - سمت راست */}
        <div
          className="position-absolute top-50 translate-middle-y d-flex flex-column align-items-start"
          style={{ right: "2rem", gap: "0.5rem" }}
        >
          <div className="fs-5 fw-bold mb-2">
            سفر آموزشی ما از اینجا آغاز می‌شود:
          </div>

          <Link
            href="#section1"
            className="fs-6 text-decoration-none hover-underline"
          >
- عوامل کلیدی در رضایت زناشویی
          </Link>
          <Link
            href="#section2"
            className="fs-6 text-decoration-none hover-underline"
          >
- اهمیت مهارت حل تعارض
          </Link>
          <Link
            href="#section3"
            className="fs-6 text-decoration-none hover-underline"
          >
- راهکارهای افزایش رضایت زناشویی
          </Link>
          <Link
            href="#section4"
            className="fs-6 text-decoration-none hover-underline"
          >
- رضایت زناشویی؛ الگوی سالم برای خانواده
          </Link>
        </div>
      </div>

      <hr style={{ borderTop: "1px solid #ccc", width: "100%" }} />
    </>
  );
}

export default MainImage;