import "bootstrap/dist/css/bootstrap.min.css";
import "@/pages/magazine-page/index.css";
import Header from "@/pages/hope/Header";
import MainImage from "@/pages/hope/MainImage";
import Article from "@/pages/hope/page";

const Hope = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
};

export default Hope;