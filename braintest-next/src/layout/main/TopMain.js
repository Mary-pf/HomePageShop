
"use client";
import { useState } from "react";
import SearchBox from "./SearchBox";
import Link from "next/link";

const TopMain = () => {
  const handleClick = (e) => {
    e.preventDefault();
    const element = document.getElementById("start-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    }
  const [isDark, setIsDark] = useState(false);

  return (
    <section className="top">
      <div className="describtion">
        <div className="align-items-center pt-5 px-4 pb-5">
          <div>
            <h4 className="fw-bold mb-2 mt-5">آینده را از امروز آغاز کنید</h4>
            <p>
              مجموعه ما یک بستر هوشمند و آنلاین است که آزمون‌ها و نقشه‌های
              شناختی را برگزار می‌کند و با بهره‌گیری از هوش مصنوعی، گزارش‌هایی
              دقیق و شخصی‌سازی‌شده ارائه می‌دهد. این پلتفرم امکان تعامل مؤثر
              میان متخصصان، مدارس، والدین و آزمون‌دهنده‌ها را فراهم می‌سازد تا
              شناختی روشن از وضعیت فعلی و مسیر بهبود شکل گیرد. همه‌جا، همیشه و
              به‌سادگی در دسترس.
            </p>
            

            <Link
              href="#start-section"
              className="etc btn mt-4"
              style={{ cursor: "pointer" }}
              onClick={handleClick}
            >
              از کجا شروع کنم
            </Link>


          </div>

          <div className="center-container">
          <SearchBox />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopMain;
