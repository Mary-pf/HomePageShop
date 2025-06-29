import "bootstrap/dist/css/bootstrap.min.css";
import "@/pages/magazine-page/index.css";
import Header from "@/pages/marriage/Header";
import MainImage from "@/pages/marriage/MainImage";
import Article from "@/pages/marriage/page";


const Marriage = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
};

export default Marriage;