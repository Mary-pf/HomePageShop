import "bootstrap/dist/css/bootstrap.min.css";
import "../pages/magazine-page/index.css";
import Header from "../pages/magazine-page/Header";
import MainImage from "../pages/magazine-page/MainImage";

const Layout = ({ children }) => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <main>{children}</main>
    </div>
  );
};

export default Layout;
