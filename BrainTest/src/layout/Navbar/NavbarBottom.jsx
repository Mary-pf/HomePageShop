import { Link } from "react-router-dom";

const NavbarBottom = () => {
    return (
      <nav className="navbar-bottom navbar-expand-lg">
        <div className="container">
          {/* <!-- دکمه همبرگری --> */}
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
                <Link className="nav-link" href="#">
                  خانه
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" href="#">
                  نقشه شناخت
                </Link>
              </li>
              <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  دسته‌بندی‌ها
                </Link>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" href="#">
                      <i className="bi bi-book"></i> مدرسه
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="#">
                      <i className="bi bi-hospital"></i> کلینیک روانشناسی
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="#">
                      <i className="fas fa-user-md"></i> روانشناس
                    </Link>
                  </li>

                  <li>
                    <Link className="dropdown-item" href="#">
                      <i className="bi bi-activity"></i> روانپزشک
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="#">
                      <i className="bi bi-search"></i> پژوهشگر
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="#">
                      <i className="bi bi-people"></i> پدر و مادر
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="#">
                      <i className="bi bi-person-check"></i> آزمون‌دهنده
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="#">
                      <i className="bi bi-graph-up-arrow"></i> پایگاه سنجش
                    </Link>
                  </li>
                </ul>
              </li>
              <li className="nav-item">
                <Link className="nav-link" href="#">
                  وبلاگ
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    );
}

export default NavbarBottom;