const MindMap = () => {
    return (
      <section>
        <div className="container">
          <div className="plan row align-items-center px-2">
            <div className="col-md-6">
              <h4 className="fw-bold mb-2">نقشه‌های شناختی</h4>
              <p>
                نقشه‌های شناختی ابزارهای پیشرفته‌ای هستند که با استفاده از هوش
                مصنوعی و آزمون‌های معتبر روانشناسی، به تحلیل عمیق و دقیق وضعیت
                شناختی و روانی افراد می‌پردازند. این نقشه‌ها به‌طور
                شخصی‌سازی‌شده برای کمک به کلینیک‌ها، مدارس، والدین و متخصصان
                طراحی شده‌اند تا بتوانند نقاط قوت و چالش‌های هر فرد را شفاف‌سازی
                کنند و مسیرهای بهبود و رشد را هموار سازند. هدف ما ایجاد درکی
                عمیق‌تر از خود و دیگران است تا با بهره‌برداری از پتانسیل‌های
                واقعی، به تحول و ارتقای کیفیت زندگی دست یابیم.
              </p>
              <button className="btn btn-primary mt-2">
                نقشه های شناخت ذهنی
              </button>
            </div>
            <div className="col-md-6 mt-5">
              <div>
                <img
                  src="./assets/Images/plan-3.jpeg"
                  className="plan-pic rounded-4"
                  alt="..."
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
}

export default MindMap;