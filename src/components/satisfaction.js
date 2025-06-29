import "bootstrap/dist/css/bootstrap.min.css";
import "@/pages/magazine-page/index.css";
import Header from "@/pages/satisfaction/Header";
import MainImage from "@/pages/satisfaction/MainImage";
import Article from "@/pages/satisfaction/page";




const Satisfaction = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
};

export default Satisfaction;