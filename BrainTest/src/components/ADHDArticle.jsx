import "bootstrap/dist/css/bootstrap.min.css";
import "../pages/magazine-page/index.css";
import Header from "../pages/adhd/Header";
import MainImage from "../pages/adhd/MainImage";
import Article from "../pages/adhd/Article";

const ADHDArticle = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
};

export default ADHDArticle;
