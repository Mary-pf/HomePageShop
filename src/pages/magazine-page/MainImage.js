import Link from "next/link";

function MainImage() {
  return (
    <>
      <div className="main-image-container position-relative">
        <img  loading="lazy"
          src="/assets/Images/journal3.jpeg"
          alt="..."
          className="img-fluid  main-img"
          style={{
            maxHeight: "30rem",
            // opacity: 0.8,
            // display: "block",
            // marginLeft: "auto", // درست اینه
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
            - چرا این همکاری فرصت طلایی شماست؟
          </Link>
          <Link
            href="#section2"
            className="fs-6 text-decoration-none hover-underline"
          >
            - عضویت در شبکه پیشرو روانشناسان ایران
          </Link>
          <Link
            href="#section3"
            className="fs-6 text-decoration-none hover-underline"
          >
            - دسترسی به آزمون‌های معتبر و اقتصادی
          </Link>
          <Link
            href="#section4"
            className="fs-6 text-decoration-none hover-underline"
          >
            - همکاری ویژه و استثنایی با BRAINTEST!
          </Link>
        </div>
      </div>

      <hr style={{ borderTop: "1px solid #ccc", width: "100%" }} />
    </>
  );
}

export default MainImage;