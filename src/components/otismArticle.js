import "bootstrap/dist/css/bootstrap.min.css";
import "@/pages/magazine-page/index.css";
import MainImage from "@/pages/otismArticle/MainImage";
// import Article from "/pages/otismArticle/Article";
import Header from "@/pages/otismArticle/Header";
import Article from "@/pages/otismArticle/Article";

const Otism = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
};

export default Otism;