import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme, setTheme } from "@/redux/themeSlice.js";

const SunIcon = () => (
  <svg
    id="theme-toggle-light-icon"
    className="w-4 h-4"
    fill="currentColor"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
      fillRule="evenodd"
      clipRule="evenodd"
    ></path>
  </svg>
);

const MoonIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
  >
    <mask
      id="mask0_236_180"
      style={{ maskType: "alpha" }}
      maskUnits="userSpaceOnUse"
      x="0"
      y="0"
      width="16"
      height="16"
    >
      <rect
        width="15.1369"
        height="15.1369"
        transform="matrix(-1 0 0 1 15.7532 0.445312)"
        fill="#D9D9D9"
      ></rect>
    </mask>
    <g mask="url(#mask0_236_180)">
      <path
        d="M8.27447 14.4969C10.0566 14.4969 11.5678 13.8762 12.8079 12.635C14.0481 11.3937 14.6682 9.8812 14.6682 8.09748C14.6682 6.61203 14.2089 5.29163 13.2904 4.13627C12.3719 2.9809 11.1483 2.23623 9.61981 1.90225C9.31604 1.826 9.08001 1.90032 8.91173 2.12522C8.74344 2.35011 8.72922 2.5972 8.86906 2.86649C9.02431 3.1493 9.13955 3.4431 9.21477 3.7479C9.28999 4.05269 9.3276 4.37324 9.3276 4.70956C9.3276 5.94344 8.89612 6.99224 8.03317 7.85596C7.17021 8.71967 6.12233 9.15152 4.88954 9.15152C4.5202 9.15152 4.16724 9.10471 3.83068 9.01109C3.49412 8.91747 3.1995 8.80889 2.94684 8.68534C2.70769 8.57724 2.48637 8.59438 2.28288 8.73675C2.07941 8.87911 2.00627 9.09521 2.06345 9.38504C2.33031 10.8664 3.04982 12.0887 4.222 13.0519C5.39418 14.0152 6.745 14.4969 8.27447 14.4969ZM8.27447 13.3676C7.17124 13.3676 6.18083 13.0633 5.30326 12.4547C4.42568 11.8462 3.78631 11.0525 3.38513 10.0738C3.63587 10.1365 3.8866 10.1867 4.13734 10.2243C4.38807 10.262 4.63881 10.2808 4.88954 10.2808C6.43157 10.2808 7.7448 9.73812 8.82923 8.65273C9.91366 7.56734 10.4559 6.25295 10.4559 4.70956C10.4559 4.4586 10.4371 4.20765 10.3995 3.95669C10.3618 3.70573 10.3117 3.45477 10.249 3.20382C11.2269 3.60535 12.0198 4.24529 12.6279 5.12364C13.2359 6.00199 13.5399 6.99327 13.5399 8.09748C13.5399 9.55304 13.0259 10.7953 11.9979 11.8242C10.9699 12.8531 9.72874 13.3676 8.27447 13.3676Z"
        fill="currentColor"
      ></path>
    </g>
  </svg>
);

const NavbarTop = () => {
  const theme = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    dispatch(setTheme(savedTheme));
  }, []);

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <nav className="navbar navbar-expand-lg fixed-top">
      <div className="container-fluid">
        <img  loading="lazy"
          className="navbar-brand ms-4"
          style={{ width: "60px" }}
          src="/assets/Images/1002832919.png"
          alt="Logo"
        />

        <button
  className="custom-toggler d-lg-none"
  type="button"
  data-bs-toggle="collapse"
  data-bs-target="#navbarSupportedContent"
  aria-controls="navbarSupportedContent"
  aria-expanded="false"
  aria-label="تغییر منو"
  style={{
    position: "fixed",
    top: "20px",
    right: "120px",
    zIndex: 1100,
    color: "#fff",
    // backgroundColor: "#fff",
    // border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "6px 10px"
  }}
>
  <span className="navbar-toggler-icon"></span>
</button>

        <div className="centered-text">
          <p className="nav-txt">
            مجموعه تست مغز: آغاز فصل نوینی در مسیر تخصص روانشناسی
          </p>
        </div>
        <div className="btn-container d-md-flex align-items-center">
          <div className="btn-login">
            <button className="ms-5">
              <a
                href="https://app.braintest.ir/authentication/form/?u=consumer"
                className="txt2 no-underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                ثبت نام / ورود
              </a>
            </button>
          </div>
          <button
            className="theme-toggle-btn ms-2"
            onClick={() => dispatch(toggleTheme())}
          >
            <span
              className={`toggle-circle ${theme === "dark" ? "move-right" : ""}`}
              key={theme}
            >
              {theme === "dark" ? <MoonIcon /> : <SunIcon />}
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default NavbarTop;
