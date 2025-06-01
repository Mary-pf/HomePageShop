import React from "react";
import { FiPhone } from "react-icons/fi";
import { FaHourglassHalf } from "react-icons/fa";
import { Container, Row, Col } from "react-bootstrap";
import NavbarTop from "../layout/Navbar/NavbarTop";

const ArticlePage = () => {
  return (
    <>
      <NavbarTop />
      <div style={{ marginTop: "70px" }}>
        <div className="article-bg py-4 px-3 custom-shadow">
          <Container
            className="bg-light bg-article rounded p-3"
            style={{
              maxWidth: "70rem",
              boxShadow: "0 2px 6px rgba(0, 0, 0, 0.15)",
            }}
          >
            <div className="d-flex justify-content-between text-muted small mb-2 mt-3">
              {/* <div>11 اردیبهشت 1404</div> */}
              {/* <div>BrainTest</div> */}
            </div>

            <h1 class="text-center mb-4 custom-border">
              همکاری استراتژیک با روانشناسان
            </h1>

            {/* <hr style={{ width: "60rem", borderColor: "black" }} /> */}

            <Row>
              <Col md={6} className="text-end">
                <div className="responsive-container">
                  <h4 className="fw-bold mb-0 text-center">
                    همکاری
                    <br />
                    BRAINTEST
                    <br />
                    با روانشناسان
                    <br />و کلینیک‌های برتر
                  </h4>
                  <img
                    src="./assets/Images/ChatGPT Image Jun 1, 2025, 04_48_42 PM.png"
                    alt="همکاری"
                    className="responsive-image mb-4"
                  />
                </div>

                <hr style={{ border: "1px solid black", width: "18rem" }} />
                <p className="fst-italic text-secondary border-start border-3 ps-3 my-3">
                  BRAINTEST آینده روانشناسی را رقم می‌زند؛ با تحلیل هوشمند،
                  آزمون‌های دقیق و ارائه خدماتی فراتر از انتظار.
                </p>
                <h6 style={{ fontWeight: "bold" }}>
                  - چرا این همکاری فرصت طلایی شماست؟
                </h6>
                <p>
                  با BRAINTEST، وارد آینده روانشناسی شوید! به جمع روانشناسان
                  پیشرو بپیوندید، از پنل اختصاصی و مجموعه‌ای از دقیق‌ترین
                  آزمون‌های روانشناسی با دسترسی آسان و مقرون‌به‌صرفه بهره‌مند
                  شوید، و با اولین دستیار هوش مصنوعی روانشناسی در ایران،
                  پیچیده‌ترین کیس‌ها را در کمترین زمان تحلیل کنید.
                  <br />
                  خدمات شخصی‌سازی‌شده، راهکارهای بومی و ارتقای حرفه‌ای، همه در
                  یک پلتفرم علمی و پیشرفته برای شما فراهم است.
                </p>
                <h6 style={{ fontWeight: "bold" }}>
                  - همکاری ویژه و استثنایی با BRAINTEST!
                </h6>
                <div>
                  <p>
                    به دنبال جهش در حرفه‌تان هستید؟ این همکاری، سکوی پرتاب
                    شماست!
                  </p>
                  <p>
                    برای اطلاعات و آشنایی با شرایط، همین حالا تماس بگیرید:
                    <br />
                    <FiPhone
                      style={{ verticalAlign: "middle", marginRight: "5px" }}
                    />
                    ۰۲۱-۹۱۰۱۲۸۱۶
                  </p>
                  <p>
                    <FaHourglassHalf
                      style={{ verticalAlign: "middle", marginRight: "5px" }}
                    />
                    فرصت‌ها منتظر نمی‌مانند… آینده حرفه‌ای شما از همین امروز
                    شروع می‌شود!
                  </p>
                </div>
              </Col>

              <Col md={5} className="mt-5 text-end">
                <h6 style={{ fontWeight: "bold" }}>
                  تحولی نوین در خدمات روانشناسی با BRAINTEST
                </h6>
                <h6 style={{ fontWeight: "bold" }} className="text-muted">
                  - عضویت در شبکه پیشرو روانشناسان ایران
                </h6>
                <p>
                  با ورود به پلتفرم BRAINTEST، به جمع متخصصان برتر بپیوندید و از
                  پنل اختصاصی با امکانات نوین و فناوری پیشرفته بهره‌مند شوید.
                </p>
                <h6 style={{ fontWeight: "bold" }} className="text-muted">
                  - دسترسی به آزمون‌های معتبر و اقتصادی
                </h6>
                <p>
                  آزمون‌های روانشناسی علمی و دقیق با تفاسیر تخصصی، تنها با
                  هزینه‌ای استثنایی (۹ تا ۱۵ هزار تومان) — کاهش هزینه، افزایش
                  سود.
                </p>
                <h6 style={{ fontWeight: "bold" }} className="text-muted">
                  - ابرروانشناس هوشمند: دستیار AI برای تحلیل پیچیده‌ترین
                  پرونده‌ها
                </h6>
                <p>
                  اولین دستیار هوش مصنوعی روانشناسی در ایران، با الگوریتم‌های
                  پیشرفته، تحلیل سریع و دقیق برای درمان مؤثر و رضایت بیشتر
                  مراجعین
                </p>
                <h6 style={{ fontWeight: "bold" }} className="text-muted">
                  - آزمون‌های شناختی شخصی‌سازی‌شده و بومی
                </h6>
                <p>
                  راهکارهای علمی و اختصاصی متناسب با هر مراجع، مبتنی بر شرایط
                  فرهنگی ایران — درمان شفاف‌تر، سریع‌تر و مؤثرتر.
                </p>
                <img
                  src="./assets/Images/Artboard 1.png"
                  alt="Article visual"
                  className="img-fluid mb-3 rounded"
                  style={{ marginTop: "10rem" }}
                />
              </Col>
            </Row>

            <div className="d-flex justify-content-center text-muted small mt-2">
              <a
                href="https://www.braintest.ir"
                className="text-decoration-none text-muted"
              >
                www.braintest.ir
              </a>
              {/* <div>page 5</div> */}
            </div>
          </Container>
        </div>
      </div>
    </>
  );
};

export default ArticlePage;
