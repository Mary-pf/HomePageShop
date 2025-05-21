import React, { useEffect, useState } from "react";

const MindTest = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const darkClassExists = document.body.classList.contains("dark-mode");
    setIsDarkMode(darkClassExists);

    const observer = new MutationObserver(() => {
      setIsDarkMode(document.body.classList.contains("dark-mode"));
    });

    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section>
      <div className="container pt-4 mt-4">
        <div className="plan row align-items-center px-2">
          <div className="col-md-6 mt-5">
            <img
              src={
                isDarkMode
                  ? "./assets/Images/dark-plane4.jpeg"
                  : "./assets/Images/plan-4.jpeg"
              }
              className="plan-pic rounded-4"
              alt="تصویر آزمون شناختی"
            />
          </div>
          <div className="col-md-6">
            <h4 className="fw-bold">آزمون‌های شناختی</h4>
            <p>
              ما آزمون‌های شناختی و روانشناسی شخصی‌سازی‌شده و بومی‌سازی‌شده‌ای
              ارائه می‌دهیم که وضعیت روانی و شناختی هر فرد را به‌دقت ارزیابی
              می‌کنند...
            </p>
            <button className="btn btn-primary mt-2">شروع سفر ذهنی من</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MindTest;
