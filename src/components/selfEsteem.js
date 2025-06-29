import "bootstrap/dist/css/bootstrap.min.css";
import "@/pages/magazine-page/index.css";
import Header from "@/pages/selfEsteem/Header";
import MainImage from "@/pages/selfEsteem/MainImage";
import Article from "@/pages/selfEsteem/page";





const SelfEsteem = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
};

export default SelfEsteem;