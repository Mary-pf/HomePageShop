"use client";

import { Container, Tab, Nav, Row, Col, Card, Button,Accordion } from "react-bootstrap";
import Head from "next/head";
import { useState } from "react";
import { AiFillHome } from "react-icons/ai";
import Footer from "@/components/Footer";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "@/app/globals.css"
import "./company.css";

export default function Home() {
  const cardsData = {
    sazmanyar: {
      title: "سازمانیار؛ همراه سازمان شما",
      text: "پلتفرم سازمانی ای‌سنج امکان ارزیابی تخصصی در کوتاه‌ترین زمان را جهت شناخت دقیق منابع انسانی برای شما میسر می‌کند.",
      features: ["✔️ دسترسی به آزمون‌های تخصصی شغلی", "✔️ امنیت و محرمانگی بالا", "✔️ پشتیبانی فنی"],
      img: "/images/banner-top.png",
      btn: "برای شروع همکاری، کلیک کنید",
    },
    ravanyar: {
      title: "روانیار؛ همراه روان‌شناس‌ها",
      text: "با روانیار می‌توانید آزمون‌های معتبر روان‌شناسی را اجرا کنید، گزارش‌های دقیق بگیرید و مراجعین را بهتر بشناسید.",
      features: ["✔️ آزمون‌های روان‌شناسی معتبر", "✔️ گزارش‌های دقیق و حرفه‌ای", "✔️ ذخیره‌سازی امن داده‌ها"],
      img: "/images/banner-2.png",
    },
    amoozeshyar: {
      title: "آموزشیار؛ همراه یادگیری شما",
      text: "این بخش مخصوص آموزش و یادگیری مهارت‌هاست. شامل دوره‌های متنوع و منابع آموزشی کاربردی.",
      features: ["✔️ دسترسی به دوره‌های آموزشی", "✔️ منابع متنوع و به‌روز", "✔️ امکان یادگیری تعاملی"],
      img: "/images/banner-3.png",
    },
  };

  const gridData = {
    sazmanyar: [
      { icon: "bi-speedometer2", title: "عملکرد سریع", text: "تجربه‌ای سریع و بدون مشکل در استفاده از پلتفرم و اجرای آزمون‌ها." },
      { icon: "bi-shield-lock", title: "امنیت بالا", text: "اطلاعات کاربران به صورت کاملاً امن و محرمانه نگهداری می‌شوند." },
      { icon: "bi-people", title: "پشتیبانی حرفه‌ای", text: "تیم پشتیبانی آماده پاسخگویی به سوالات شماست." },
    ],
    ravanyar: [
      { icon: "bi-book", title: "آزمون‌های معتبر", text: "دسترسی به آزمون‌های روان‌شناسی معتبر برای مدارس و روان‌شناسان." },
      { icon: "bi-bar-chart", title: "گزارش‌های دقیق", text: "گزارش‌های حرفه‌ای برای شناخت بهتر مراجعین." },
      { icon: "bi-lock", title: "حفظ حریم خصوصی", text: "اطلاعات مراجعین محرمانه نگه‌داری می‌شود." },
    ],
    amoozeshyar: [
      { icon: "bi-journal-bookmark", title: "دوره‌های آموزشی", text: "دوره‌های متنوع و کاربردی برای توسعه مهارت‌ها." },
      { icon: "bi-laptop", title: "منابع به‌روز", text: "منابع آموزشی به‌روز و کاربردی برای یادگیری سریع." },
      { icon: "bi-people", title: "تجربه تعاملی", text: "آموزش به صورت تعاملی و جذاب." },
    ],
  };

  const subTextData = {
    sazmanyar: "پشتیبانی ۲۴ ساعته و امنیت بالا، تجربه‌ای بی‌نظیر در سازمانیار فراهم می‌کند.",
    ravanyar: "دسترسی سریع و آسان به آزمون‌ها و گزارش‌ها، فرآیند روانیار را ساده می‌کند.",
    amoozeshyar: "یادگیری تعاملی و منابع کاربردی، مسیر پیشرفت شما را سریع‌تر می‌کند.",
  };

  const bannerTabsData = {
    sazmanyar: [
      { title: "عملکرد سریع", text: "تجربه استفاده سریع و روان", img: "/images/bnr3.jpeg" },
      { title: "امنیت بالا", text: "حفظ حریم خصوصی و امنیت داده‌ها", img: "/images/bnr1.png" },
      { title: "پشتیبانی اختصاصی", text: "تیم پشتیبانی پاسخگو", img: "/images/bnr2.png" },
    ],
    ravanyar: [
      { title: "آزمون معتبر", text: "دسترسی به آزمون‌های روانشناسی معتبر", img: "/images/banner1.jpg" },
      { title: "گزارش حرفه‌ای", text: "تحلیل دقیق عملکرد مراجعین", img: "/images/banner2.jpg" },
      { title: "حفظ حریم خصوصی", text: "اطلاعات محرمانه محفوظ می‌ماند", img: "/images/banner3.jpg" },
    ],
    amoozeshyar: [
      { title: "دوره کاربردی", text: "دوره‌های آموزشی مفید و کاربردی", img: "/images/banner1.jpg" },
      { title: "منابع به‌روز", text: "دسترسی به منابع آموزشی تازه و کامل", img: "/images/banner2.jpg" },
      { title: "تجربه تعاملی", text: "آموزش جذاب و تعاملی", img: "/images/banner3.jpg" },
    ],
  };

  const faqData = [
    { question: "چطور می‌توانم در سازمانیار ثبت‌نام کنم؟", answer: "برای ثبت‌نام کافیست روی دکمه کلیک کنید و فرم را تکمیل نمایید." },
    { question: "آیا داده‌های کاربران محفوظ است؟", answer: "تمامی داده‌ها با امنیت بالا ذخیره می‌شوند." },
    { question: "چطور به آزمون‌های روانشناسی دسترسی پیدا کنم؟", answer: "پس از ثبت‌نام، در بخش روانیار می‌توانید آزمون‌ها را مشاهده کنید." },
    { question: "چطور می‌توانم در سازمانیار ثبت‌نام کنم؟", answer: "برای ثبت‌نام کافیست روی دکمه کلیک کنید و فرم را تکمیل نمایید." },
    { question: "آیا داده‌های کاربران محفوظ است؟", answer: "تمامی داده‌ها با امنیت بالا ذخیره می‌شوند." },
    { question: "چطور به آزمون‌های روانشناسی دسترسی پیدا کنم؟", answer: "پس از ثبت‌نام، در بخش روانیار می‌توانید آزمون‌ها را مشاهده کنید." },
    { question: "چطور می‌توانم در سازمانیار ثبت‌نام کنم؟", answer: "برای ثبت‌نام کافیست روی دکمه کلیک کنید و فرم را تکمیل نمایید." },
    { question: "آیا داده‌های کاربران محفوظ است؟", answer: "تمامی داده‌ها با امنیت بالا ذخیره می‌شوند." },
    { question: "چطور به آزمون‌های روانشناسی دسترسی پیدا کنم؟", answer: "پس از ثبت‌نام، در بخش روانیار می‌توانید آزمون‌ها را مشاهده کنید." },
  ];

  const testimonials = [
    { name: "علی رضایی", text: "سازمانیار باعث شد مدیریت منابع انسانی ما خیلی سریع‌تر و ساده‌تر بشه.", img: "/images/user1.jpg" },
    { name: "سمیرا احمدی", text: "گزارش‌های حرفه‌ای و طراحی کاربرپسند خیلی به ما کمک کرد.", img: "/images/user2.jpg" },
  ];

  const [activeTab, setActiveTab] = useState("sazmanyar");
  const [activeBanner, setActiveBanner] = useState(0);

  const renderGrid = (data) => (
    <Row className="mb-5 g-4">
      {data.map((item, idx) => (
        <Col key={idx} xs={12} md={4}>
          <Card className="text-center h-100 shadow-sm border-0 p-3 hover-scale">
            <Card.Body>
              <i className={`bi ${item.icon} fs-1 mb-3 text-primary`}></i>
              <Card.Title className="fw-bold">{item.title}</Card.Title>
              <Card.Text className="text-muted">{item.text}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );

  const renderBannerTabs = (key) => (
    <>
      <Row className="mb-4 text-center" style={{marginTop:"40px"}}>
        {bannerTabsData[key].map((item, idx) => (
          <Col key={idx} xs={6} md={4}>
            <div
              className={`banner-tab p-3 shadow-sm rounded ${activeBanner === idx ? "active" : ""}`}
              onClick={() => setActiveBanner(idx)}
            >
              <h6 className="fw-bold">{item.title}</h6>
            </div>
          </Col>
        ))}
      </Row>
      <div className="banner-content-wrapper shadow-lg rounded overflow-hidden">
        <div key={activeBanner} className="banner-content fade-in d-flex flex-column flex-md-row align-items-center">
          {/* <div className="p-4 flex-md-1">
            <h4 className="fw-bold">{bannerTabsData[key][activeBanner].title}</h4>
            <p>{bannerTabsData[key][activeBanner].text}</p>
          </div> */}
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
          integrity="sha384-T3c6CoIi6uLrA9TneNEoa7RxnatzjcDSCmG1MXxSR1GAsXEV/Dwwykc2MPK8M2HN"
          crossOrigin="anonymous"
        />
      </Head>
<button
              onClick={() => router.push("/")}
              className="position-fixed d-flex justify-content-center align-items-center"
              style={{
                top: "50px",
                right: "20px",
                width: "55px",
                height: "55px",
                borderRadius: "50%",
                border: "2px solid #666",
                backgroundColor: "#0d3b66",
                zIndex: 1050,
                boxShadow: "0 0 10px rgba(0,0,0,0.1)",
                cursor: "pointer",
              }}
              aria-label="خانه"
            >
                    <AiFillHome size={24} style={{color:"white"}}/>
            </button>
      <Container className="mt-5 mb-5" dir="rtl">
        <Tab.Container activeKey={activeTab} onSelect={(k) => { setActiveTab(k); setActiveBanner(0); }}>
          {/* تب‌ها */}
          <Nav variant="tabs" className="custom-tabs mb-5 justify-content-center">
  {Object.keys(cardsData).map((key) => (
    <Nav.Item key={key}>
      <Nav.Link eventKey={key} className="fw-bold px-4 py-2">
        {key === "amoozeshyar" ? "برنامه‌های آموزشی" : cardsData[key].title.split("؛")[0]}
      </Nav.Link>
    </Nav.Item>
  ))}
</Nav>


          {Object.keys(cardsData).map((key) => (
            <Tab.Content key={key}>
              <Tab.Pane eventKey={key}>
                {/* Hero Section */}
                <Row className="align-items-center" style={{marginBottom:"130px", marginTop:"100px"}}>
                  <Col md={6} className="fade-up">
                    <h2 className="fw-bold mb-3 text-navy">{cardsData[key].title}</h2>
                    <p className="text-muted mb-4">{cardsData[key].text}</p>
                    {cardsData[key].btn && <Button className="custom-btn">{cardsData[key].btn}</Button>}
                  </Col>
                  <Col md={6} className="text-center">
                    <img src={cardsData[key].img} className="img-fluid rounded shadow" />
                  </Col>
                </Row>
                {/* Features Grid */}
                {renderGrid(gridData[key])}
                <p className="text-center fs-5 text-muted" style={{marginBottom:"130px", marginTop:"100px"}}>{subTextData[key]}</p>
                {/* Banner Tabs */}
                {renderBannerTabs(key)}

                {/* Sub Text */}
                <p className="text-center fs-5 text-muted" style={{marginBottom:"130px", marginTop:"100px"}}>{subTextData[key]}</p>
              </Tab.Pane>
            </Tab.Content>
          ))}
        </Tab.Container>

        {/* CTA Section */}
        <div className="py-5 text-center text-white" style={{ background: "#0d3b66", borderRadius: "16px", marginBottom:"130px", marginTop:"100px" }}>
          <h2 className="fw-bold mb-3">همین امروز به ما بپیوندید</h2>
          <p className="mb-4">راهکارهای ما آماده‌اند تا سازمان شما را هوشمندتر کنند.</p>
          <Button className="custom-btn">ثبت‌نام</Button>
        </div>

        {/* Testimonials */}
        <h2 className="fw-bold mb-4 mt-5 text-center" style={{marginBottom:"130px", marginTop:"100px"}}>نظرات کاربران</h2>
        <Row className="my-5">
          {testimonials.map((t, idx) => (
            <Col md={6} key={idx}>
              <div className="custom-card text-center">
                <img src={t.img} className="rounded-circle mb-3" width="80" alt="..."/>
                <p className="text-muted">{t.text}</p>
                <h6 className="fw-bold">{t.name}</h6>
              </div>
            </Col>
          ))}
        </Row>

        {/* FAQ Section */}
        <h2 className="fw-bold mb-4 mt-5 text-center" style={{marginBottom:"130px", marginTop:"100px"}}>سوالات متداول</h2>
        <Accordion className="custom-accordion" defaultActiveKey="">
  {faqData.map((item, idx) => (
    <Accordion.Item eventKey={idx.toString()} key={idx}>
      <Accordion.Header>
        {item.question}
      </Accordion.Header>
      <Accordion.Body>
        {item.answer}
      </Accordion.Body>
    </Accordion.Item>
  ))}
</Accordion>

        {/* Footer
        <footer className="py-4 mt-5 text-center text-white" style={{ background: "#0d3b66" }}>
          <p className="mb-1">© 2025 سامانه سازمانیار - همه حقوق محفوظ است.</p>
          <p className="small">طراحی شده با ❤️ و Bootstrap</p>
        </footer> */}
      </Container>
      <Footer />
    </>
  );
}
