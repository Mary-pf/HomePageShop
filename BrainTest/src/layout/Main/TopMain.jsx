import { useState } from "react";

const TopMain = () => {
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
            <button className="etc btn mt-2">از کجا شروع کنم</button>
          </div>

          <div className="center-container">
            <form className="search-wrapper mt-5">
              <input
                id="search-input"
                name="search"
                placeholder="دنبال چه آزمونی هستید که شما رو بهتر بشناسه؟"
                autoComplete="off"
              />
              <span className="search-icon">
                <i className="fas fa-search"></i>
              </span>

              <ul className="dropdown-suggestions shadow-sm rounded-3 mt-2">
                <li>
                  <i className="fas fa-children me-2 text-muted"></i> آزمون‌های
                  کودک و نوجوان
                </li>
                <li>
                  <i className="fas fa-user-group me-2 text-muted"></i>{" "}
                  آزمون‌های بزرگسال
                </li>
                <li>
                  <i className="fas fa-brain me-2 text-muted"></i> آزمون‌های
                  تخصصی
                </li>
                <li>
                  <i className="fas fa-award me-2 text-muted"></i> آزمون‌های
                  ویژه مدارک
                </li>
              </ul>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopMain;
