
import { useEffect } from "react";
import Link from "next/link";

const NavbarBottom = () => {
  // useEffect(() => {
  //   import('bootstrap/dist/js/bootstrap.bundle.min.js');
  // }, []);
  return (
      <nav className="navbar-bottom navBot navbar-expand-lg stay-hidden-mobile" style={{ paddingTop: "100px" }}>

      <div className="container">

        {/* <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="تغییر منو"
        >
          <span className="navbar-toggler-icon"></span>
        </button> */}

        {/* <!-- محتوای منو --> */}
        {/* <div className="collapse navbar-collapse" id="navbarSupportedContent"> */}
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 justify-content-center">
            <li className="nav-item">
              <Link className="nav-link pe-5" href="#">
                خانه
              </Link>
            </li>
            <li className="nav-item dropdown pe-4">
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
                  <Link className="dropdown-item"                 href="https://braintest.ir/authentication/">
                    <i className="bi bi-book"></i> مدرسه
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item"                 href="https://braintest.ir/authentication/">
                    <i className="bi bi-hospital"></i> کلینیک روانشناسی
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item"                 href="https://braintest.ir/authentication/">
                    <i className="fas fa-user-md"></i> روانشناس
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item"                 href="https://braintest.ir/authentication/">
                    <i className="bi bi-activity"></i> روانپزشک
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item"                 href="https://braintest.ir/authentication/">
                    <i className="bi bi-search"></i> پژوهشگر
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item"                 href="https://braintest.ir/authentication/">
                    <i className="bi bi-people"></i> پدر و مادر
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item"                 href="https://braintest.ir/authentication/">
                    <i className="bi bi-person-check"></i> آزمون‌دهنده
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item"                 href="https://braintest.ir/authentication/">
                    <i className="bi bi-graph-up-arrow"></i> پایگاه سنجش
                  </Link>
                </li>
              </ul>
            </li>
            <li className="nav-item pe-4">
              <Link className="nav-link" href="/CognitiveMap">
                نقشه شناخت
              </Link>
            </li>
            <li className="nav-item pe-4">
              <Link className="nav-link" href="/Vip">
                اشتراک VIP
              </Link>
            </li>
            <li className="nav-item pe-4">
              <Link className="nav-link" href="/Courses">
                آزمون‌ها
              </Link>
            </li>
            
            <li className="nav-item pe-4">
              <Link className="nav-link ms-2" href="/blog">
                وبلاگ
              </Link>
            </li>
         <li className="nav-item pe-4">
  <Link
    className="nav-link ms-2 d-flex align-items-center gap-2"
    href="#"
    style={{
      pointerEvents: "none",
      cursor: "default",
      color: "#6c757d",
    }}
  >
    همکاری با ما
    <span
      className="badge text-bg-warning"
      style={{ fontSize: "0.7rem", padding: "0.35em 0.6em" }}
    >
      به زودی
    </span>
  </Link>
</li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavbarBottom;
