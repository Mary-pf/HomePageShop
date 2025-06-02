import "bootstrap/dist/css/bootstrap.min.css";
import "../pages/magazine-page/index.css";
import Header from "../pages/ParentTitle/Header";
import MainImage from "../pages/ParentTitle/MainImage";
import Article from "../pages/ParentTitle/Article";

const ParentTile = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
};

export default ParentTile;
