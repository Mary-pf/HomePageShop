import "bootstrap/dist/css/bootstrap.min.css";
import "../pages/magazine-page/index.css";
import Header from "../pages/articleLove/Header";
import MainImage from "../pages/articleLove/MainImage";
import Article from "../pages/articleLove/Article";

const Article2 = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
}

export default Article2;
