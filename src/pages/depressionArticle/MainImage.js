import Link from "next/link";

function MainImage() {
  return (
    <>
      <div className="main-image-container position-relative">
        <img  loading="lazy"
          src="/images/WhatsApp Image 2025-08-07 at 9.34.24 AM.jpeg"
          alt="..."
          className="img-fluid w-100 main-img"
          style={{
            maxHeight: "30rem",
            // opacity: 0.8,
            // display: "block",
            // marginLeft: "auto",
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
            - نشانه‌های افسردگی را بشناسید
          </Link>

          {/* آیتم با زیرمجموعه */}
          <div>
            <Link
              href="#section2"
              className="fs-6 text-decoration-none hover-underline"
            >
              - افسردگی قابل درمان است
            </Link>
            <div
              className="ms-4 d-flex flex-column mt-1"
              style={{ gap: "0.25rem" }}
            >
              <Link
                href="#section2-1"
                className="pe-4 text-decoration-none hover-underline"
              >
                • دارو درمانی
              </Link>
              <Link
                href="#section2"
                className="pe-4 text-decoration-none hover-underline"
              >
                • روان‌درمانی
              </Link>
            </div>
          </div>

          <Link
            href="#section2"
            className="fs-6 text-decoration-none hover-underline"
          >
            - چرا دچار افسردگی می‌شویم؟
          </Link>
          <Link
            href="#section2"
            className="fs-6 text-decoration-none hover-underline"
          >
            - مراقبت‌های فردی در کنار درمان
          </Link>
        </div>
      </div>

      <hr style={{ borderTop: "1px solid #ccc", width: "100%" }} />
    </>
  );
}

export default MainImage;