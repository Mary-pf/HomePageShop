"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useParams } from "next/navigation";
import { notFound } from "next/navigation";
import { Container, Row, Col } from "react-bootstrap";
import { FiPhone } from "react-icons/fi";
import { testsData } from "@/data/testData";

const TestPage = () => {
  const { slug } = useParams();
  const test = testsData.find((t) => t.slug === slug);

  const [activeSection, setActiveSection] = useState(null);

  const handleScroll = useCallback(
    (e, id) => {
      e.preventDefault();
      const target = document.getElementById(id);
      if (target) {
        const offset = target.getBoundingClientRect().top + window.scrollY - 100;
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
    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  if (!test) return notFound();

  return (
    <>
      <div>
        <div className="article-bg py-4 px-3">
          <Container
            className="bg-light bg-article rounded p-3"
            style={{ maxWidth: "70rem" }}
            dir="rtl"
          >
            <header className="text-muted small text-end mb-3"></header>

            <h1 className="text-center mb-4 custom-border">{test.title}</h1>

            <Row className="mb-4">
              {/* ستون دوم - منو و باکس اقدامات */}
              <Col
                md={5}
                className="mt-4 order-1 order-md-2"
              >
                {/* منوی بخش‌ها */}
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

                {/* باکس اقدامات */}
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
                    {/* دکمه گزارش */}
                    <button
                      className="px-4 py-2 rounded-pill d-flex align-items-center gap-2 text-nowrap border-0 pastel-btn pastel-blue"
                      onClick={() => alert("گزارش آزمون")}
                    >
                      <i className="bi bi-file-earmark-text"></i> نمونه گزارش
                    </button>

                    {/* دکمه خرید */}
                    <button
                      className="px-4 py-2 rounded-pill d-flex align-items-center gap-2 border-0 pastel-btn pastel-green"
                      onClick={() => alert("خرید آزمون")}
                    >
                      <i className="bi bi-cart-check"></i> خرید آزمون
                    </button>
                  </div>
                </div>
              </Col>

              {/* ستون اول - تصویر و متن */}
              <Col
                md={7}
                className="order-2 order-md-1"
                /* در موبایل دوم نمایش داده میشه */
              >
                {/* تصویر آزمون */}
                <div className="text-center mb-4">
                  <img
                    src={test.image}
                    alt={test.title}
                    className="img-fluid rounded shadow-sm"
                    style={{ maxWidth: "400px", width: "100%", height: "auto" }}
                  />
                </div>

                {/* کل متن (معرفی + ویژگی‌ها + اطلاعات تکمیلی) */}
                <section className="text-columns" dir="rtl" style={{ textAlign: "justify", fontFamily: "'Vazirmatn', sans-serif", fontSize: "1rem", lineHeight: "1.6" }}>
                  {/* معرفی آزمون */}
                  <div className="avoid-break" id="section1">
                    <h5
                      className="fw-bold border-bottom pb-1 mb-3"
                      style={{ borderColor: "#bbb", marginTop: 0 }}
                    >
                      معرفی آزمون
                    </h5>
                    <p style={{ marginTop: 0 }}>{test.description}</p>
                  </div>
                

                  {/* اطلاعات تکمیلی */}
                  <div className="avoid-break" id="section3">
                    <h5
                      className="fw-bold border-bottom pb-1 mb-3"
                      style={{ borderColor: "#bbb", marginTop: 0 }}
                    >
                      اطلاعات تکمیلی
                    </h5>
                    <div>
                      <h6 className="fw-semibold mb-1" style={{ marginTop: 0 }}>
                        مناسب برای:
                      </h6>
                      <p className="text-justify" style={{ fontSize: "1rem", marginTop: 0 }}>
                        {test.targetGroups.join("، ")}
                      </p>
                    </div>
                    {/* <div>
                      <h6 className="fw-semibold mb-1" style={{ marginTop: 0 }}>
                        مدت زمان:
                      </h6>
                      <p className="text-justify" style={{ marginTop: 0 }}>
                        {test.duration}
                      </p>
                    </div> */}
                  </div>
                  {/* ویژگی‌های آزمون */}
                  {test.features?.length > 0 && (
                    <div className="avoid-break" id="section2">
                      <h5
                        className="fw-bold border-bottom pb-1 mb-3"
                        style={{ borderColor: "#bbb", marginTop: 0 }}
                      >
                        ویژگی‌های آزمون
                      </h5>
                      <ul
                        className="ps-3"
                        style={{ listStyleType: "disc", marginTop: 0, fontSize: "14px" }}
                      >
                        {test.features.map((feature, i) => (
                          <li key={i} className="mb-2">
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </section>

                {/* تماس */}
                <section className="mt-5">
                <div
  className="fw-bold"
  style={{
    fontSize: "1rem",
    direction: "ltr",
    textAlign: "left",
    fontFamily: "'Vazirmatn', sans-serif",
    display: "inline-block",
  }}
>
  <p style={{ marginBottom: "0.3rem", color: "#000" }}>
    :برای خرید یا دریافت اطلاعات بیشتر، تماس بگیرید
  </p>
  <p
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      margin: 0,
      cursor: "pointer",
      color: "#444",
      fontWeight: "bold",
      fontSize: "1rem",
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
      </div>
    </>
  );
};

export default TestPage;
