const NavbarTop = () => {
    return (
      <nav className="navbar navbar-expand-lg fixed-top">
        <div className="container-fluid">
          <img
            className="navbar-brand ms-4"
            src="./assets/Images/logo.png"
            alt="Logo"
            href="#"
          />
          {/* <!-- فرم ورود سمت چپ --> */}
          <div className="btn-login">
            <button className="ms-2">ورود</button>
            <button className="ps-4">عضویت</button>
          </div>
          <button className="btn border-0">
            <i className="fas fa-adjust"></i>
          </button>
        </div>
      </nav>
    );
}

export default NavbarTop;