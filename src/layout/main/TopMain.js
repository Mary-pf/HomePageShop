"use client";
import { useState } from "react";
import SearchBox from "./SearchBox";
import Link from "next/link";

const TopMain = ({ onScrollClick }) => {
  
  const [isDark, setIsDark] = useState(false);

  return (
    <section className="top">
      <div className="describtion">
        <div className="align-items-center pt-2 px-4 padd">
          <div>
            <h4 className="fw-bold mb-2 mt-5">آینده را از امروز آغاز کنید</h4>
            <p className="text-center" style={{fontSize:"18px"}}>
              مجموعه ما یک بستر هوشمند و آنلاین است که آزمون‌ها و نقشه‌های
              شناختی را برگزار می‌کند و با بهره‌گیری از هوش مصنوعی، گزارش‌هایی
              دقیق و شخصی‌سازی‌شده ارائه می‌دهد. این پلتفرم امکان تعامل مؤثر
              میان متخصصان، مدارس، والدین و آزمون‌دهنده‌ها را فراهم می‌سازد تا
              شناختی روشن از وضعیت فعلی و مسیر بهبود شکل گیرد. همه‌جا، همیشه و
              به‌سادگی در دسترس.
            </p>
            

            <button
  className="etc btn mt-5 mb-4"
  style={{
    position: "relative",
    zIndex: 999,
    cursor: "pointer",
    fontSize: "18px"

  }}
   onClick={onScrollClick}
>
  از کجا شروع کنم
</button>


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
