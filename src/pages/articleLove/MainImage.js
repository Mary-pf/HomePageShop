import Link from "next/link";

function MainImage() {
  return (
    <>
      <div className="main-image-container position-relative">
        <img  loading="lazy"
          src="/assets/Images/journal8.jpeg"
          alt="..."
          className="img-fluid main-img"
          style={{
            width: "100rem",
            maxHeight: "30rem",
            // display: "block",
            // marginRight: "auto",
          }}
        />

        {/* تایتل‌ها روی عکس - سمت راست */}
        <div
          className="position-absolute top-50 translate-middle-y d-flex flex-column align-items-start"
          style={{ right: "2rem", gap: "0.5rem" }}
        >
          <div
            className="fs-5 fw-bold mb-2"
            style={{
              fontSize: "clamp(1rem, 3vw, 2rem)",  // متن کوچکتر
              lineHeight: 1.2,
            }}
          >
            سفر آموزشی ما از اینجا آغاز می‌شود:
          </div>

          {[
            ["#section1", "چرا این همکاری فرصت طلایی شماست؟"],
            ["#section2", "عضویت در شبکه پیشرو روانشناسان ایران"],
            ["#section3", "دسترسی به آزمون‌های معتبر و اقتصادی"],
            ["#section4", "همکاری ویژه و استثنایی با BRAINTEST!"],
          ].map(([href, text]) => (
            <Link
              key={href}
              href={href}
              className="text-decoration-none hover-underline"
              style={{
                fontSize: "clamp(0.75rem, 2.5vw, 1rem)",  // متن کوچکتر
                lineHeight: 1.3,
              }}
            >
              – {text}
            </Link>
          ))}
        </div>
      </div>

      <hr style={{ borderTop: "1px solid #ccc", width: "100%" }} />
    </>
  );
}

export default MainImage;
