import Link from "next/link";

function MainImage() {
  return (
    <>
      <div className="main-image-container position-relative">
      <img  loading="lazy"
          src="/images/WhatsApp Image 2025-08-07 at 12.26.23 PM.jpeg"
          alt="..."
          className="img-fluid main-img"
          // style={{
          //   width: "100rem",
          //   maxHeight: "30rem",
          //   // opacity: 0.8,
          //   display: "block",
          //   marginRight: "auto",
          // }}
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
- کانون کنترل درونی: کلید موفقیت
          </Link>
          <Link
            href="#section2"
            className="fs-6 text-decoration-none hover-underline"
          >
- سلامت فکری: نوآوری و سازگاری سریع
          </Link>
          <Link
            href="#section3"
            className="fs-6 text-decoration-none hover-underline"
          >
- ریسک‌پذیری متعادل: مدیریت بهینه ریسک‌ها
          </Link>
          <Link
            href="#section4"
            className="fs-6 text-decoration-none hover-underline"
          >
- توفیق طلبی: انگیزه و پشتکار
          </Link>
          <Link
            href="#section4"
            className="fs-6 text-decoration-none hover-underline"
          >
- چالش‌طلبی: جستجوی فرصت‌های جدید
          </Link>
        </div>
      </div>

      <hr style={{ borderTop: "1px solid #ccc", width: "100%" }} />
    </>
  );
}

export default MainImage;