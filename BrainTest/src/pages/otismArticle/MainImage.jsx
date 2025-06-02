function MainImage() {
  return (
    <>
      <div className="position-relative">
        <img
          src="./assets/Images/journal3.jpeg"
          alt="..."
          className="img-fluid"
          style={{
            maxHeight: "30rem",
            opacity: 0.8,
            display: "block",
            marginLeft: "auto",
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

          <a
            href="#section1"
            className="fs-6 text-decoration-none hover-underline"
          >
            - علائم اصلی اوتیسم
          </a>

          {/* آیتم با زیرمجموعه */}
          <div>
            <a
              href="#section2"
              className="fs-6 text-decoration-none hover-underline"
            >
              - علت اوتیسم چیست؟
            </a>
            <div
              className="ms-4 d-flex flex-column mt-1"
              style={{ gap: "0.25rem" }}
            >
              <a
                href="#section2-1"
                className="pe-4 text-decoration-none hover-underline"
              >
                • عوامل ژنتیکی
              </a>
              <a
                href="#section2-2"
                className="pe-4 text-decoration-none hover-underline"
              >
                • عوامل محیطی
              </a>
            </div>
          </div>

          <a
            href="#section3"
            className="fs-6 text-decoration-none hover-underline"
          >
            - چگونه اوتیسم تشخیص داده می‌شود؟
          </a>

          {/* آیتم با زیرمجموعه */}
          <div>
            <a
              href="#section4"
              className="fs-6 text-decoration-none hover-underline"
            >
              - روش‌های درمان و مدیریت اوتیسم
            </a>
            <div
              className="ms-4 d-flex flex-column mt-1"
              style={{ gap: "0.25rem" }}
            >
              <a
                href="#section4-1"
                className="pe-4 text-decoration-none hover-underline"
              >
                • رفتاردرمانی
              </a>
              <a
                href="#section4-2"
                className="pe-4 text-decoration-none hover-underline"
              >
                • دارودرمانی
              </a>
              <a
                href="#section4-3"
                className="pe-4 text-decoration-none hover-underline"
              >
                • حمایت آموزشی
              </a>
            </div>
          </div>
        </div>
      </div>

      <hr style={{ borderTop: "1px solid #ccc", width: "100%" }} />
    </>
  );
}

export default MainImage;
