import { useState } from "react";

const TopMain = () => {
    const [isDark, setIsDark] = useState(false);
  
    return (
      <section className={`top ${isDark ? "dark-mode" : ""}`}>
        <div className="describtion">
          <div className="align-items-center pt-5 px-4 pb-5">
            <div>
              <h4 className="fw-bold mb-2 mt-4">آینده را از امروز آغاز کنید</h4>
              <p>
                مجموعه ما یه بستر آنلاین ساده و کارآمده که هم آزمون‌ها و
                نقشه‌های شناختی رو برگزار می‌کنه و هم با کمک هوش مصنوعی گزارش‌ها
                رو دقیقاً برای خود شما شخصی‌سازی می‌کنه. اینجا متخصص‌ها، مدارس،
                والدین و آزمون‌دهنده‌ها می‌تونن با هم در ارتباط باشن تا شناخت
                بهتری از وضعیت فعلی و راهکارهای رشد و بهبود داشته باشن. هرجا که
                باشید همه چی کاملاً آنلاین و راحت در دسترسه!
              </p>
              <button className="etc btn mt-2">از کجا شروع کنم</button>
            </div>

            <div className="center-container">
              <form className="search-wrapper mt-4">
                <input
                  id="search-input"
                  name="search"
                  placeholder="دنبال چه آزمونی هستید که شما رو بهتر بشناسه؟"
                  autoComplete="off"
                />
                <span className="search-icon">
                  <i className="fas fa-search"></i>
                </span>

                <ul className="dropdown-suggestions">
                  <li> لورم ایپسوم</li>
                  <li> لورم ایپسوم</li>
                  <li> لورم ایپسوم</li>
                  <li> لورم ایپسوم</li>
                  <li> لورم ایپسوم</li>
                  <li> لورم ایپسوم</li>
                  <li> لورم ایپسوم</li>
                </ul>
              </form>
            </div>
          </div>
        </div>
      </section>
    );
}

export default TopMain;