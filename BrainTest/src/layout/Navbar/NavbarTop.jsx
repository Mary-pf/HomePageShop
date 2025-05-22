import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../../redux/themeSlice.js";

const NavbarTop = () => {
  const theme = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();

  return (
    <nav className="navbar navbar-expand-lg fixed-top">
      <div className="container-fluid">
        <img
          className="navbar-brand ms-4"
          src="./assets/Images/logo.png"
          alt="Logo"
        />

        <div className="centered-text">
          <p className="nav-txt">مجموعه تست مغز: آغاز فصل نوینی در مسیر تخصص روانشناسی</p>
        </div>

        <div className="btn-login">
          <button className="ms-2">ورود</button>
          <button className="ps-4">عضویت</button>
        </div>

        {/* دکمه تغییر تم */}
        <button
          className="btn border-0"
          onClick={() => dispatch(toggleTheme())}
          title="تغییر تم"
        >
          <i className="fas fa-adjust theme-icon"></i>
        </button>
      </div>
    </nav>
  );
};

export default NavbarTop;
