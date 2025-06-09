function MainImage() {
  return (
    <>
      <div className="position-relative">
        <img
          src="./assets/Images/journal6.jpeg"
          alt="..."
          className="img-fluid"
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
          <div className="fs-5 fw-bold mb-2">
            سفر آموزشی ما از اینجا آغاز می‌شود:
          </div>

          <a
            href="#section1"
            className="fs-6 text-decoration-none hover-underline"
          >
            - نشانه‌های افسردگی را بشناسید
          </a>

          {/* آیتم با زیرمجموعه */}
          <div>
            <a
              href="#section2"
              className="fs-6 text-decoration-none hover-underline"
            >
              - افسردگی قابل درمان است
            </a>
            <div
              className="ms-4 d-flex flex-column mt-1"
              style={{ gap: "0.25rem" }}
            >
              <a
                href="#section2-1"
                className="pe-4 text-decoration-none hover-underline"
              >
                • دارو درمانی
              </a>
              <a
                href="#section2-2"
                className="pe-4 text-decoration-none hover-underline"
              >
                • روان‌درمانی
              </a>
            </div>
          </div>

          <a
            href="#section3"
            className="fs-6 text-decoration-none hover-underline"
          >
            - چرا دچار افسردگی می‌شویم؟
          </a>
          <a
            href="#section3"
            className="fs-6 text-decoration-none hover-underline"
          >
            - مراقبت‌های فردی در کنار درمان
          </a>
        </div>
      </div>

      <hr style={{ borderTop: "1px solid #ccc", width: "100%" }} />
    </>
  );
}

export default MainImage;
