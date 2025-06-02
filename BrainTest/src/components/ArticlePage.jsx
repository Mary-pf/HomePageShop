import "bootstrap/dist/css/bootstrap.min.css";
import "../pages/magazine-page/index.css";
import Header from "../pages/magazine-page/Header";
import MainImage from "../pages/magazine-page/MainImage";
import Article from "../pages/magazine-page/Article";

const ArticlePage = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
}

export default ArticlePage;
