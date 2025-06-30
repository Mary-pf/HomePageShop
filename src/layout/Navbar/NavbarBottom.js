import { useEffect } from "react";
import Link from "next/link";

const NavbarBottom = () => {
  useEffect(() => {
    import('bootstrap/dist/js/bootstrap.bundle.min.js');
  }, []);

  return (
    <nav className="navbar navbar-expand-sm navbar-light bg-light fixed-bottom">
      <div className="container-fluid">
        {/* دکمه‌ی کالپس (همبرگر) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarBottomContent"
          aria-controls="navbarBottomContent"
          aria-expanded="false"
          aria-label="تغییر منو"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* محتوای منو */}
        <div className="collapse navbar-collapse" id="navbarBottomContent">
          <ul className="navbar-nav w-100 justify-content-around">
            <li className="nav-item">
              <Link className="nav-link" href="#">خانه</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/CognitiveMap">نقشه شناخت</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/Vip">اشتراک VIP</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/Courses">آزمون‌ها</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/blog">وبلاگ</Link>
            </li>
            <li className="nav-item">
              <span className="nav-link text-secondary">همکاری با ما</span>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavbarBottom;
