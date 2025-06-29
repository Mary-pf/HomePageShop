import "bootstrap/dist/css/bootstrap.min.css";
import "@/pages/magazine-page/index.css";
import Header from "@/pages/spirituality/Header";
import MainImage from "@/pages/spirituality/MainImage";
import Article from "@/pages/spirituality/page";



const Spirituality = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
};

export default Spirituality;