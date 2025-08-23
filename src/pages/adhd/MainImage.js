import Link from "next/link";

function MainImage() {
  return (
    <>
      <div className="main-image-container position-relative">
        <img  loading="lazy"
          src="/assets/Images/journal5.jpeg"
          alt="..."
          className="img-fluid main-img"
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
- مغز متفاوت، نه معیوب
          </Link>
          <Link
            href="#section2"
            className="fs-6 text-decoration-none hover-underline"
          >
- دارو؛ شروعی برای تمرکز
          </Link>
          <Link
            href="#section3"
            className="fs-6 text-decoration-none hover-underline"
          >
- درمان رفتاری؛ یادگیری رفتار نو
          </Link>
          <Link
            href="#section4"
            className="fs-6 text-decoration-none hover-underline"
          >
- CBT؛ مخصوص بزرگ‌تر
          </Link>
        </div>
      </div>

      <hr style={{ borderTop: "1px solid #ccc", width: "100%" }} />
    </>
  );
}

export default MainImage;