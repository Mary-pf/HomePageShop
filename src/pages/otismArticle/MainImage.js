import React from "react";

function MainImage({ onScrollTo }) {
  return (
    <>
      <div className="main-image-container position-relative">
        <img  loading="lazy"
          src="/assets/Images/journal7.jpeg"
          alt="..."
          className="img-fluid main-img"
          style={{
            width: "100%",
            maxHeight: "30rem",
            // opacity: 0.8,
            display: "block",
            marginRight: "auto",
          }}
        />

        <div
          className="position-absolute top-50 translate-middle-y d-flex flex-column align-items-start"
          style={{ right: "2rem", gap: "0.5rem" }}
        >
          <div className="fs-5 fw-bold mb-2">
            سفر آموزشی ما از اینجا آغاز می‌شود:
          </div>

          <div
            className="fs-6 text-decoration-none hover-underline"
            style={{ cursor: "pointer" }}
            onClick={() => onScrollTo("section1")}
          >
            - علائم اصلی اوتیسم
          </div>

          <div
            className="fs-6 text-decoration-none hover-underline"
            style={{ cursor: "pointer" }}
            onClick={() => onScrollTo("section2")}
          >
            - علت اوتیسم چیست؟
          </div>

          <div
            className="fs-6 text-decoration-none hover-underline"
            style={{ cursor: "pointer" }}
            onClick={() => onScrollTo("section3")}
          >
            - چگونه اوتیسم تشخیص داده می‌شود؟
          </div>

          <div
            className="fs-6 text-decoration-none hover-underline"
            style={{ cursor: "pointer" }}
            onClick={() => onScrollTo("section4")}
          >
            - روش‌های درمان و مدیریت اوتیسم
          </div>
        </div>
      </div>

      <hr style={{ borderTop: "1px solid #ccc", width: "100%" }} />
    </>
  );
}

export default MainImage;
