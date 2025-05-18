import React from "react";
import { Link } from "react-router-dom";

const exams = [
  {
    icon: "bi bi-book",
    title: "مدرسه",
    desc: "آزمون‌هایی برای دانش‌آموزان",
    delay: "0.1s",
  },
  {
    icon: "fas fa-user-md",
    title: "روانشناس",
    desc: "آزمون‌های تشخیصی حرفه‌ای",
    delay: "0.2s",
  },
  {
    icon: "bi bi-search",
    title: "پژوهشگر",
    desc: "آزمون‌های آماری و پژوهشی",
    delay: "0.3s",
  },
  {
    icon: "bi bi-hospital",
    title: "کلینیک روانشناسی",
    desc: "آزمون‌های درمانی و روان‌درمانی",
    delay: "0.4s",
  },
  {
    icon: "bi bi-person-check",
    title: "آزمون‌دهنده",
    desc: "آزمون‌های عمومی برای رشد فردی",
    delay: "0.5s",
  },
  {
    icon: "bi bi-people",
    title: "پدر و مادر",
    desc: "آزمون‌هایی برای درک بهتر فرزندان",
    delay: "0.6s",
  },
  {
    icon: "bi bi-capsule",
    title: "روانپزشک",
    desc: "آزمون‌هایی برای ارزیابی دارویی و بالینی",
    delay: "0.7s",
  },
  {
    icon: "bi bi-bar-chart-line",
    title: "پایگاه سنجش",
    desc: "آزمون‌های پایه برای ارزیابی ملی",
    delay: "0.8s",
  },
];

const ExamSection = () => {
  return (
    <section className="exam">
      <div className="container py-5" style={{ marginRight: 0 }}>
        <div className="d-flex justify-content-between mb-4 ms-3">
          <div className="d-flex items-center align-self-start">
            <svg
              className="text-dark-550 dark:text-white ml-4"
              width="40"
              height="34"
              viewBox="0 0 37 34"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="10" cy="24" r="10" fill="currentColor" />
              <circle
                cx="30"
                cy="13"
                r="7"
                fill="currentColor"
                fillOpacity="0.4"
              />
              <circle
                cx="15"
                cy="4"
                r="4"
                fill="currentColor"
                fillOpacity="0.7"
              />
            </svg>
            <h5 className="tmb-5 fw-bold">آزمون‌های خودشناسی و رشد فردی</h5>
          </div>
        </div>

        <div className="row justify-content-center">
          {exams.map((exam, index) => (
            <div
              key={index}
              className="col-12 col-sm-6 col-md-3 col-xl-3 mb-4 wow animate__animated animate__fadeInUp"
              data-wow-delay={exam.delay}
            >
              <div className="card shadow-sm text-center p-4">
                <i
                  className={`${exam.icon} icon-style ${
                    exam.icon === "fas fa-user-md" ? "pb-3" : ""
                  }`}
                ></i>{" "}
                <h5 className="mt-3">{exam.title}</h5>
                <p className="text-muted">{exam.desc}</p>
                <Link to="#" className="btn btn-outline btn-sm">
                  شروع آزمون
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExamSection;
