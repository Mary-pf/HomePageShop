import Link from "next/link";

function MainImage() {
  return (
    <>
      <div className="main-image-container position-relative">
        <img  loading="lazy"
          src="/assets/Images/journal4.jpeg"
          alt="..."
          className="img-fluid w-100 main-img"
          style={{
            maxHeight: "30rem",
            // opacity: 0.8,
            display: "block",
            marginLeft: "auto",
          }}
        />

        {/* تایتل‌ها روی عکس - سمت راست */}
        <div
          className="position-absolute top-50 translate-middle-y d-flex flex-column align-items-start"
          style={{ right: "2rem", gap: "0.5rem" }}
        >
          <div className="fs-5 fw-bold mb-2" style={{marginTop: "100px"}}>
            سفر آموزشی ما از اینجا آغاز می‌شود:
          </div>

          <Link
            href="#section1"
            className="fs-6 text-decoration-none hover-underline"
          >
            - پیچیدگی علائم و تشخیص اشتباه
          </Link>
          <Link
            href="#section2"
            className="fs-6 text-decoration-none hover-underline"
          >
            - پیش‌داوری‌ها و باورهای نادرست
          </Link>
          <Link
            href="#section3"
            className="fs-6 text-decoration-none hover-underline"
          >
            - چشم‌اندازی برای مداخله مؤثر
          </Link>

          <div style={{ paddingTop: "100px", fontSize: "1.4rem" }}>
            {/* <p>تاریخ انتشار: ....</p> */}
            <p>
              <i className="bi bi-clock"></i> مدت مطالعه: ۴ دقیقه
            </p>
          </div>
        </div>
      </div>

      <hr style={{ borderTop: "1px solid #ccc", width: "100%" }} />
    </>
  );
}

export default MainImage;