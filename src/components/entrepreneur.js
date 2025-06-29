import "bootstrap/dist/css/bootstrap.min.css";
import "@/pages/magazine-page/index.css";
import Header from "@/pages/entrepreneur/Header";
import MainImage from "@/pages/entrepreneur/MainImage";
import Article from "@/pages/entrepreneur/page";



const Entrepreneur = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
};

export default Entrepreneur;