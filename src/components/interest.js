import "bootstrap/dist/css/bootstrap.min.css";
import "@/pages/magazine-page/index.css";
import Header from "@/pages/interest/Header";
import MainImage from "@/pages/interest/MainImage";
import Article from "@/pages/interest/page";


const Interest = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
};

export default Interest;