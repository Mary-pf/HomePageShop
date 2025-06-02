import "bootstrap/dist/css/bootstrap.min.css";
import "../pages/magazine-page/index.css";
import Header from "../pages/depressionArticle/Header";
import MainImage from "../pages/depressionArticle/MainImage";
import Article from "../pages/depressionArticle/Article";

const Depression = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
};

export default Depression;
