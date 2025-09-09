"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useParams, notFound, useRouter } from "next/navigation";
import { Container, Row, Col, Modal, Button } from "react-bootstrap";
import { FiPhone } from "react-icons/fi";
import { testsData } from "@/data/testData";

const TestPage = () => {
  const { slug } = useParams();
  const router = useRouter();
  const test = testsData.find((t) => t.slug === slug);

  const [showReport, setShowReport] = useState(false);
  const [reportUrl, setReportUrl] = useState("");
  const [activeSection, setActiveSection] = useState(null);

  const handleScroll = useCallback(
    (e, id) => {
      e.preventDefault();
      const target = document.getElementById(id);
      if (target) {
        const offset =
          target.getBoundingClientRect().top + window.scrollY - 100;
        window.scrollTo({ top: offset, behavior: "smooth" });
        setActiveSection(id);
      }
    },
    []
  );

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach((section) => observer.observe(section));
    return () =>
      sections.forEach((section) => observer.unobserve(section));
  }, []);

  const formatText = (text) => {
  if (!text) return null;

  // اگر آرایه است، هر آیتم را جداگانه تبدیل به <p> کن
  if (Array.isArray(text)) {
    return text.map((line, i) => {
      if (!line || !line.trim()) return null;
      return <p key={i}>{line}</p>;
    });
  }

  // اگر رشته است، split کن
  if (typeof text === "string") {
    return text.split("\n").map((line, i) => {
      if (!line.trim()) return null;
      return <p key={i}>{line}</p>;
    });
  }

  return null;

};


  if (!test) return notFound();

  return (
    <>
<Modal
  show={showReport}
  onHide={() => setShowReport(false)}
  size="xl"
  centered
  className="custom-report-modal"
>
  <Modal.Header
    className="d-flex justify-content-between align-items-center"
    style={{
      background: "linear-gradient(135deg, #6a89cc, #82ccdd)",
      color: "#fff",
      borderBottom: "none",
    }}
  >
    {/* تیتر سمت راست */}
    <Modal.Title className="fw-bold">
      📄 نمونه گزارش: {test.title}
    </Modal.Title>

    {/* دکمه‌ها سمت چپ */}
    <div className="d-flex gap-2">
      {/* پرینت */}
      <Button
        variant="light"
        size="sm"
        className="rounded-circle shadow-sm"
        title="چاپ"
        onClick={() => {
          const iframe = document.querySelector("#report-iframe");
          iframe?.contentWindow?.print();
        }}
      >
        <i className="bi bi-printer"></i>
      </Button>

      {/* دانلود */}
      <Button
        variant="light"
        size="sm"
        className="rounded-circle shadow-sm"
        title="دانلود"
        onClick={() => window.open(test.reportUrl, "_blank")}
      >
        <i className="bi bi-download"></i>
      </Button>

      {/* بستن (❌) */}
      <Button
        variant="light"
        size="sm"
        className="rounded-circle shadow-sm"
        title="بستن"
        onClick={() => setShowReport(false)}
      >
        <i className="bi bi-x-lg"></i>
      </Button>
    </div>
  </Modal.Header>

  <Modal.Body
    style={{
      height: "80vh",
      padding: "0",
      background: "#f8fafc",
    }}
  >
    <div
      className="d-flex justify-content-center align-items-center h-100"
      style={{
        background: "#fff",
        borderRadius: "0 0 12px 12px",
        overflow: "hidden",
      }}
    >
      <iframe
        id="report-iframe"
        src={`${reportUrl}#toolbar=0&navpanes=0&scrollbar=1&view=FitH`}
        title="نمونه گزارش"
        width="100%"
        height="100%"
        style={{ border: "none", background: "#fff" }}
      />
    </div>
  </Modal.Body>
</Modal>

      <div className="article-bg py-4 px-3">
        <Container
          className="bg-light bg-article rounded p-3"
          style={{ maxWidth: "70rem" }}
          dir="rtl"
        >
          <h1 className="text-center mb-4 custom-border">{test.title}</h1>

          <Row className="mb-4">
            {/* ستون دوم - منو و باکس اقدامات */}
            <Col md={5} className="mt-4 order-1 order-md-2">
              <aside
                className="rounded-4 shadow-sm p-4"
                style={{
                  top: "100px",
                  backgroundColor: "#e8f4fa",
                  border: "1px solid #c9e4ef",
                }}
              >
                <h6
                  className="fw-bold mb-4 text-center border-bottom pb-2"
                  style={{ color: "#3b6e8f" }}
                >
                  <i className="bi bi-list-ul me-2 icon-flip-y"></i> بخش‌های آزمون
                </h6>

                <ul>
                  <li>
                    <a
                      href="#section1"
                      className={activeSection === "section1" ? "active" : ""}
                      onClick={(e) => handleScroll(e, "section1")}
                    >
                      <i className="bi bi-info-circle me-2"></i> معرفی آزمون
                    </a>
                  </li>

                  {test.features?.length > 0 && (
                    <li>
                      <a
                        href="#section2"
                        className={activeSection === "section2" ? "active" : ""}
                        onClick={(e) => handleScroll(e, "section2")}
                      >
                        <i className="bi bi-stars me-2"></i> ویژگی‌ها
                      </a>
                    </li>
                  )}

                  <li>
                    <a
                      href="#section3"
                      className={activeSection === "section3" ? "active" : ""}
                      onClick={(e) => handleScroll(e, "section3")}
                    >
                      <i className="bi bi-info-square me-2"></i> اطلاعات تکمیلی
                    </a>
                  </li>
                </ul>
              </aside>

              <div
                className="border rounded-4 shadow-sm p-4 mt-4"
                style={{
                  backgroundColor: "#fef9f6",
                  borderColor: "#f8d6c5",
                }}
              >
                <h6
                  className="fw-bold mb-3 text-center"
                  style={{ color: "#a66c87" }}
                >
                  <i className="bi bi-check2-circle me-2"></i> امکانات مرتبط با آزمون
                </h6>

                <p className="text-center mb-3" style={{ color: "#777" }}>
                  برای مشاهده گزارش یا خرید آزمون از دکمه‌های زیر استفاده کنید:
                </p>

                <p
                  className="fw-bold text-center mb-4"
                  style={{ fontSize: "1.2rem", color: "#7cb68e" }}
                >
                  قیمت: {test.price.toLocaleString()} تومان
                </p>

      <div className="d-flex justify-content-center gap-2 flex-wrap">
  {/* نمونه گزارش */}
  <div className="position-relative">
    <button
      className="px-4 py-2 rounded-pill d-flex align-items-center gap-2 text-nowrap border-0 pastel-btn pastel-blue"
      onClick={() => {
        if (!test.comingSoon && test.reportUrl) {
          setReportUrl(test.reportUrl);
          setShowReport(true);
        }
      }}
      disabled={test.comingSoon || !test.reportUrl}
    >
      <i className="bi bi-file-earmark-text"></i>
      نمونه گزارش
    </button>
    {test.comingSoon && (
      <span
        className="badge bg-warning text-dark position-absolute top-0 translate-middle"
        style={{ fontSize: "0.65rem" }}
      >
        به زودی
      </span>
    )}
  </div>

  {/* خرید آزمون */}
  <div className="position-relative">
    <button
      className="px-4 py-2 rounded-pill d-flex align-items-center gap-2 border-0 pastel-btn pastel-green"
      onClick={() =>
        !test.comingSoon &&
        (window.location.href = "https://braintest.ir/authentication/")
      }
      disabled={test.comingSoon}
    >
      <i className="bi bi-cart-check"></i>
      خرید آزمون
    </button>
    {test.comingSoon && (
      <span
        className="badge bg-warning text-dark position-absolute top-0 translate-middle"
        style={{ fontSize: "0.65rem" }}
      >
        به زودی
      </span>
    )}
  </div>
</div>


              </div>
            </Col>

            {/* ستون اول - تصویر و متن */}
            <Col md={7} className="order-2 order-md-1">
              <div className="text-center mb-4">
                <img
                  src={test.image}
                  alt={test.title}
                  className="img-fluid rounded shadow-sm"
                  style={{ maxWidth: "400px", width: "100%", height: "auto" }}
                />
              </div>

              <section
                className="text-columns"
                dir="rtl"
                style={{
                  textAlign: "justify",
                  // fontFamily: "'Vazirmatn', sans-serif",
                  fontSize: "1rem",
                  lineHeight: "1.6",
                }}
              >
      <div className="avoid-break" id="section1">
  <h5 className="fw-bold border-bottom pb-1 mb-3">معرفی آزمون</h5>
  {formatText(test.description)}
</div>



                {test.features?.length > 0 && (
                  <div className="avoid-break" id="section2">
                    <h5 className="fw-bold border-bottom pb-1 mb-3">ویژگی‌های آزمون</h5>
                    <ul className="ps-3" style={{ listStyleType: "disc", fontSize: "14px" }}>
                      {test.features.map((feature, i) => (
                        <li key={i} className="mb-2">{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="avoid-break" id="section3">
                  <h5 className="fw-bold border-bottom pb-1 mb-3">اطلاعات تکمیلی</h5>
                  <div>
  <h6 className="fw-semibold mb-1">مناسب برای:</h6>
  {test.targetGroups.map((group, i) => (
    <p key={i}>{group}</p>
  ))}
</div>

                 
                </div>
              </section>

              <section className="mt-5">
                <div style={{ direction: "ltr", textAlign: "left" }}>
                  <p style={{ marginBottom: "0.3rem", color: "#000" }}>
                    :برای خرید یا دریافت اطلاعات بیشتر، تماس بگیرید
                  </p>
                  <p style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      margin: 0,
                      cursor: "pointer",
                      color: "#444",
                      fontWeight: "bold",
                      fontSize: "1rem"
                    }}
                  >
                    <FiPhone />
                    <a href="tel:+982191012816" style={{ color: "inherit", textDecoration: "none" }}>
                      ۰۲۱-۹۱۰۱۲۸۱۶
                    </a>
                  </p>
                </div>
              </section>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default TestPage;
