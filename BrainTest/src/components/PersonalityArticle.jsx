import "bootstrap/dist/css/bootstrap.min.css";
import "../pages/magazine-page/index.css";
import Header from "../pages/PersonalityArticle/Header";
import MainImage from "../pages/PersonalityArticle/MainImage";
import Article from "../pages/PersonalityArticle/Article";

const Personality = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
};

export default Personality;
