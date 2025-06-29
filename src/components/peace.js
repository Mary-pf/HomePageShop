import "bootstrap/dist/css/bootstrap.min.css";
import "@/pages/magazine-page/index.css";
import Header from "@/pages/peace/Header";
import MainImage from "@/pages/peace/MainImage";
import Article from "@/pages/peace/page";


const Peace = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
};

export default Peace;