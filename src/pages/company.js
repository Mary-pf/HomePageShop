"use client";

import { Container, Tab, Nav, Card, Row, Col, Button } from "react-bootstrap";
import Head from 'next/head';
import { useState } from "react";
import "./company.css";

export default function Home() {
  const cardsData = {
    sazmanyar: {
      title: "سازمانیار؛ همراه سازمان شما",
      text: "پلتفرم سازمانی ای‌سنج امکان ارزیابی تخصصی در کوتاه‌ترین زمان را جهت شناخت دقیق منابع انسانی برای شما میسر می‌کند.",
      features: ["✔️ دسترسی به آزمون‌های تخصصی شغلی","✔️ امنیت و محرمانگی بالا","✔️ پشتیبانی فنی"],
      img: "/images/sazmanyar.jpg",
      btn: "برای شروع همکاری، کلیک کنید",
      highlights: ["عملکرد سریع و امن", "تجربه کاربری حرفه‌ای", "پشتیبانی اختصاصی"]
    },
    ravanyar: {
      title: "روانیار؛ همراه روان‌شناس‌ها",
      text: "با روانیار می‌توانید آزمون‌های معتبر روان‌شناسی را اجرا کنید، گزارش‌های دقیق بگیرید و مراجعین را بهتر بشناسید.",
      features: ["✔️ آزمون‌های روان‌شناسی معتبر","✔️ گزارش‌های دقیق و حرفه‌ای","✔️ ذخیره‌سازی امن داده‌ها"],
      img: "/images/ravanyar.jpg",
      highlights: ["آزمون‌های متنوع", "گزارش‌های حرفه‌ای", "حفظ حریم خصوصی"]
    },
    amoozeshyar: {
      title: "آموزشیار؛ همراه یادگیری شما",
      text: "این بخش مخصوص آموزش و یادگیری مهارت‌هاست. شامل دوره‌های متنوع و منابع آموزشی کاربردی.",
      features: ["✔️ دسترسی به دوره‌های آموزشی","✔️ منابع متنوع و به‌روز","✔️ امکان یادگیری تعاملی"],
      img: "/images/amoozeshyar.jpg",
      highlights: ["دوره‌های کاربردی", "یادگیری تعاملی", "منابع به‌روز"]
    }
  };

  const gridData = {
    sazmanyar: [
      { icon: "bi-speedometer2", title: "عملکرد سریع", text: "تجربه‌ای سریع و بدون مشکل در استفاده از پلتفرم و اجرای آزمون‌ها." },
      { icon: "bi-shield-lock", title: "امنیت بالا", text: "داده‌ها و اطلاعات کاربران به صورت کاملاً امن و محرمانه نگهداری می‌شوند." },
      { icon: "bi-people", title: "پشتیبانی حرفه‌ای", text: "تیم پشتیبانی آماده پاسخگویی به سوالات و رفع مشکلات شما در کوتاه‌ترین زمان." }
    ],
    ravanyar: [
      { icon: "bi-book", title: "آزمون‌های معتبر", text: "دسترسی به آزمون‌های روان‌شناسی معتبر برای مدارس و روان‌شناسان." },
      { icon: "bi-bar-chart", title: "گزارش‌های دقیق", text: "گزارش‌های حرفه‌ای برای شناخت بهتر دانش‌آموزان و روند پیشرفتشان." },
      { icon: "bi-lock", title: "حفظ حریم خصوصی", text: "اطلاعات دانش‌آموزان و مدارس کاملاً محرمانه نگه‌داری می‌شود." }
    ],
    amoozeshyar: [
      { icon: "bi-journal-bookmark", title: "دوره‌های آموزشی", text: "دسترسی به دوره‌های متنوع و کاربردی برای توسعه مهارت‌ها." },
      { icon: "bi-laptop", title: "منابع به‌روز", text: "منابع آموزشی به‌روز و کاربردی برای یادگیری سریع و موثر." },
      { icon: "bi-people", title: "تجربه تعاملی", text: "آموزش به صورت تعاملی و با تجربه یادگیری جذاب." }
    ]
  };

  const descriptionData = {
    sazmanyar: "سازمانیار پلتفرمی برای مدیریت منابع انسانی است که با آزمون‌های تخصصی و دقیق، شناخت دقیقی از نیروی انسانی شما ارائه می‌دهد.",
    ravanyar: "روانیار به روان‌شناس‌ها و مدارس امکان می‌دهد آزمون‌های روانشناسی معتبر را اجرا کرده و گزارش‌های حرفه‌ای دریافت کنند.",
    amoozeshyar: "آموزشیار پلتفرمی برای یادگیری تعاملی و دسترسی به دوره‌های آموزشی متنوع و کاربردی است."
  };

  const subTextData = {
    sazmanyar: "پشتیبانی ۲۴ ساعته و امنیت بالا، تجربه‌ای بی‌نظیر در سازمانیار فراهم می‌کند.",
    ravanyar: "دسترسی سریع و آسان به آزمون‌ها و گزارش‌ها، فرآیند روانیار را ساده می‌کند.",
    amoozeshyar: "یادگیری تعاملی و منابع کاربردی، مسیر پیشرفت شما را سریع‌تر می‌کند."
  };

  const bannerTabsData = {
    sazmanyar: [
      { title: "عملکرد سریع", text: "تجربه استفاده سریع و روان", img: "/images/banner1.jpg" },
      { title: "امنیت بالا", text: "حفظ حریم خصوصی و امنیت داده‌ها", img: "/images/banner2.jpg" },
      { title: "پشتیبانی اختصاصی", text: "تیم پشتیبانی پاسخگو", img: "/images/banner3.jpg" },
      { title: "گزارش حرفه‌ای", text: "ارائه گزارش دقیق و کاربردی", img: "/images/banner4.jpg" }
    ],
    ravanyar: [
      { title: "آزمون معتبر", text: "دسترسی به آزمون‌های روانشناسی معتبر", img: "/images/banner1.jpg" },
      { title: "گزارش حرفه‌ای", text: "تحلیل دقیق عملکرد دانش‌آموزان", img: "/images/banner2.jpg" },
      { title: "حفظ حریم خصوصی", text: "اطلاعات محرمانه محفوظ می‌ماند", img: "/images/banner3.jpg" },
      { title: "دسترسی آسان", text: "دسترسی ساده به همه آزمون‌ها", img: "/images/banner4.jpg" }
    ],
    amoozeshyar: [
      { title: "دوره کاربردی", text: "دوره‌های آموزشی مفید و کاربردی", img: "/images/banner1.jpg" },
      { title: "منابع به‌روز", text: "دسترسی به منابع آموزشی تازه و کامل", img: "/images/banner2.jpg" },
      { title: "تجربه تعاملی", text: "آموزش جذاب و تعاملی", img: "/images/banner3.jpg" },
      { title: "پشتیبانی آموزشی", text: "پشتیبانی برای راهنمایی یادگیری", img: "/images/banner4.jpg" }
    ]
  };

  const faqData = [
    { question: "چطور می‌توانم در سازمانیار ثبت‌نام کنم؟", answer: "برای ثبت‌نام کافیست روی دکمه 'برای شروع همکاری، کلیک کنید' کلیک کرده و فرم را تکمیل نمایید." },
    { question: "آیا داده‌های کاربران محفوظ است؟", answer: "تمامی داده‌ها با امنیت بالا ذخیره می‌شوند و محرمانگی آن‌ها تضمین شده است." },
    { question: "چطور می‌توانم به آزمون‌های روانشناسی دسترسی پیدا کنم؟", answer: "پس از ثبت‌نام، در بخش روانیار می‌توانید به لیست آزمون‌های معتبر دسترسی داشته باشید." },
    { question: "دوره‌های آموزشی چه مدت قابل دسترسی هستند؟", answer: "پس از ثبت‌نام در آموزشیار، تمام دوره‌ها تا هر زمان که نیاز داشته باشید قابل دسترسی هستند." }
  ];

  const [activeTab, setActiveTab] = useState("sazmanyar");
  const [activeBanner, setActiveBanner] = useState(0);

  const renderGrid = (data) => (
    <Row className="mb-5 g-4">
      {data.map((item, idx) => (
        <Col key={idx} xs={12} md={4}>
          <Card className="text-center h-100 shadow-sm border-0 p-3 hover-scale">
            <Card.Body className="d-flex flex-column align-items-center justify-content-center">
              <i className={`bi ${item.icon} fs-1 mb-3 text-success`}></i>
              <Card.Title className="fw-bold">{item.title}</Card.Title>
              <Card.Text className="text-muted">{item.text}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );

  const renderCard = (data, showButton = false) => (
    <Card className="shadow-lg mb-4 border-0 custom-card-hover gradient-bg">
      <Row className="g-0 align-items-center">
        <Col md={7}>
          <Card.Body>
            <Card.Title className="fw-bold fs-4 mb-3">{data.title}</Card.Title>
            <Card.Text className="text-muted mb-3">{data.text}</Card.Text>
            <ul className="mb-3">
              {data.features.map((feat, idx) => (
                <li key={idx}>{feat}</li>
              ))}
            </ul>

            {data.highlights && (
              <div className="mb-3">
                {data.highlights.map((h, idx) => (
                  <span key={idx} className="badge bg-success me-2">{h}</span>
                ))}
              </div>
            )}

            {showButton && 
              <Button className="px-4 rounded-pill custom-btn">{data.btn}</Button>
            }
          </Card.Body>
        </Col>
        <Col md={5}>
          {data.img && <Card.Img src={data.img} className="img-fluid rounded-start"/>}
        </Col>
      </Row>
    </Card>
  );

  const renderBannerTabs = (key) => (
    <>
      <Row className="mb-4 text-center">
        {bannerTabsData[key].map((item, idx) => (
          <Col key={idx} xs={6} md={3}>
            <div
              className={`banner-tab p-3 shadow-sm rounded ${activeBanner === idx ? 'active' : ''}`}
              onClick={() => setActiveBanner(idx)}
            >
              <h6 className="fw-bold">{item.title}</h6>
            </div>
          </Col>
        ))}
      </Row>
      <div className="banner-content-wrapper shadow-lg rounded overflow-hidden">
        <div
          key={activeBanner}
          className="banner-content fade-in d-flex flex-column flex-md-row align-items-center"
        >
          <div className="p-4 flex-md-1">
            <h4 className="fw-bold">{bannerTabsData[key][activeBanner].title}</h4>
            <p>{bannerTabsData[key][activeBanner].text}</p>
          </div>
          <div className="flex-md-1">
            <img src={bannerTabsData[key][activeBanner].img} className="img-fluid rounded" />
          </div>
        </div>
      </div>
    </>
  );

  return (
    <>
      <Head>
        <title>همکاران ما</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css"
          rel="stylesheet"
        />
        <script
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"
        ></script>
      </Head>

      <Container className="mt-5 mb-5" dir="rtl">
        <Tab.Container activeKey={activeTab} onSelect={(k) => { setActiveTab(k); setActiveBanner(0); }}>
          <Nav variant="tabs" className="custom-tabs mb-4 justify-content-center">
            {Object.keys(cardsData).map((key) => (
              <Nav.Item key={key}>
                <Nav.Link eventKey={key} className="fw-bold px-4 py-2">
                  {cardsData[key].title.split("؛")[0]}
                </Nav.Link>
              </Nav.Item>
            ))}
          </Nav>

          {Object.keys(cardsData).map((key) => (
            <Tab.Content key={key}>
              <Tab.Pane eventKey={key}>

                {/* Card اصلی */}
                {renderCard(cardsData[key], key === "sazmanyar")}

                {/* Description Box */}
                <div className="mb-4 p-4 rounded">
                  <p className="fs-5">{descriptionData[key]}</p>
                </div>
                {/* Grid */}
                {renderGrid(gridData[key])}
                {renderGrid(gridData[key])}

                {/* متن زیر Grid */}
                <p className="text-center mb-5 text-muted fs-6">{subTextData[key]}</p>

                {/* Banner Tabs */}
                {renderBannerTabs(key)}
              </Tab.Pane>
            </Tab.Content>
          ))}
        </Tab.Container>

        <h2 className="fw-bold mb-4" style={{marginTop:"60px"}}>سوالات متداول</h2>
        <div className="accordion" id="faqAccordion">
          {faqData.map((item, idx) => (
            <div className="accordion-item custom-accordion" key={idx}>
              <h2 className="accordion-header" id={`heading${idx}`}>
                <button
                  className="accordion-button collapsed d-flex justify-content-between align-items-center"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#collapse${idx}`}
                  aria-expanded="false"
                  aria-controls={`collapse${idx}`}
                >
                  {item.question}
                </button>
              </h2>
              <div
                id={`collapse${idx}`}
                className="accordion-collapse collapse"
                aria-labelledby={`heading${idx}`}
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">{item.answer}</div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
