
import { useEffect } from "react";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const NavbarBottom = () => {
  useEffect(() => {
    import('bootstrap/dist/js/bootstrap.bundle.min.js');
  }, []);
  return (
    <nav className="navbar-bottom navBot navbar-expand-lg" style={{paddingTop:"100px"}}>
      <div className="container">

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="تغییر منو"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* <!-- محتوای منو --> */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 justify-content-center">
            <li className="nav-item">
              <a className="nav-link pe-5" href="#">
                خانه
              </a>
            </li>
            <li className="nav-item dropdown pe-4">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                دسته‌بندی‌ها
              </a>
              <ul className="dropdown-menu">
                <li>
                  <a className="dropdown-item" href="#">
                    <i className="bi bi-book"></i> مدرسه
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    <i className="bi bi-hospital"></i> کلینیک روانشناسی
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    <i className="fas fa-user-md"></i> روانشناس
                  </a>
                </li>

                <li>
                  <a className="dropdown-item" href="#">
                    <i className="bi bi-activity"></i> روانپزشک
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    <i className="bi bi-search"></i> پژوهشگر
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    <i className="bi bi-people"></i> پدر و مادر
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    <i className="bi bi-person-check"></i> آزمون‌دهنده
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    <i className="bi bi-graph-up-arrow"></i> پایگاه سنجش
                  </a>
                </li>
              </ul>
            </li>
            <li className="nav-item pe-4">
              <a className="nav-link" href="#">
                نقشه شناخت
              </a>
            </li>
            <li className="nav-item pe-4">
              <a className="nav-link" href="#">
                اشتراک VIP
              </a>
            </li>
            <li className="nav-item pe-4">
              <a className="nav-link" href="#">
                آزمون‌ها
              </a>
            </li>
            
            <li className="nav-item pe-4">
              <a className="nav-link ms-2" href="/blog">
                وبلاگ
              </a>
            </li>
            <li className="nav-item pe-4">
  <a
    className="nav-link ms-2 d-flex align-items-center gap-1"
    href="#"
    style={{ pointerEvents: "none", cursor: "default", color: "#6c757d" }}
  >
    همکاری با ما
    <span className="badge bg-warning text-dark">بزودی</span>
  </a>
</li>

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavbarBottom;
