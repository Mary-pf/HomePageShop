"use client";

import Link from "next/link";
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
          <div className="col-md-5 mt-5">
            <div
              className="plan-pic1 rounded-4"
              aria-label="تصویر آزمون شناختی"
            />
          </div>
          <div className="col-md-7">
            <h4 className="fw-bold mb-2">آزمون‌های شناختی</h4>
            <p style={{fontSize:"16px"}}>
              ما آزمون‌های شناختی و روانشناسی شخصی‌سازی‌شده و بومی‌سازی‌شده‌ای
              ارائه می‌دهیم که وضعیت روانی و شناختی هر فرد را به‌دقت ارزیابی
              می‌کنند. این تست‌ها با استفاده از هوش مصنوعی تحلیل شده و گزارشی
              جامع از نقاط قوت و چالش‌های فردی ارائه می‌دهند. این اطلاعات به
              متخصصان کمک می‌کند تا تصمیمات بهتری بگیرند و راهکارهای مؤثری برای
              بهبود وضعیت روانی و شناختی افراد ارائه دهند. هدف ما ارتقای کیفیت
              زندگی افراد از طریق شناخت عمیق‌تر از خود و رشد فردی است.
            </p>

             <Link href="/Courses" passHref className="d-flex justify-content-end no-underline mt-3">
            <button className="btn btn-primary mt-2">شروع سفر ذهنی من</button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MindTest;