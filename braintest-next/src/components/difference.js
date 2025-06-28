import "bootstrap/dist/css/bootstrap.min.css";
import "@/pages/magazine-page/index.css";
import Header from "@/pages/difference/Header";
import MainImage from "@/pages/difference/MainImage";
import Article from "@/pages/difference/page";




const Difference = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
};

export default Difference;