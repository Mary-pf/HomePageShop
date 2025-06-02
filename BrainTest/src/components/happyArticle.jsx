import "bootstrap/dist/css/bootstrap.min.css";
import "../pages/magazine-page/index.css";
import Header from "../pages/happyArticle/Header";
import MainImage from "../pages/happyArticle/MainImage";
import Article from "../pages/happyArticle/Article";

const Happy = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
};

export default Happy;
