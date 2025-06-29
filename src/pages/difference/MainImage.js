import Link from "next/link";

function MainImage() {
  return (
    <>
      <div className="position-relative">
    <div
          style={{
            width: "100%",
            maxHeight: "30rem",
            height: "30rem",
            backgroundColor: "#f5f1e9", // رنگ کرم روشن
            display: "block",
            marginRight: "auto",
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
- مهارت‌های فضایی و ریاضی
          </Link>
          <Link
            href="#section2"
            className="fs-6 text-decoration-none hover-underline"
          >
- مهارت‌های کلامی و زبان‌شناسی
          </Link>
          <Link
            href="#section3"
            className="fs-6 text-decoration-none hover-underline"
          >
- هوش هیجانی: شناخت و مدیریت احساسات
          </Link>
          <Link
            href="#section4"
            className="fs-6 text-decoration-none hover-underline"
          >
- تفاوت‌های ساختاری مغز
          </Link>
          <Link
            href="#section4"
            className="fs-6 text-decoration-none hover-underline"
          >
 - تأثیرات تربیتی و فرهنگی
          </Link>
        </div>
      </div>

      <hr style={{ borderTop: "1px solid #ccc", width: "100%" }} />
    </>
  );
}

export default MainImage;