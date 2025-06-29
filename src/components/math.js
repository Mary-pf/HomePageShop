import "bootstrap/dist/css/bootstrap.min.css";
import "@/pages/magazine-page/index.css";
import Header from "@/pages/math/Header";
import MainImage from "@/pages/math/MainImage";
import Article from "@/pages/math/page";



const Math = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
};

export default Math;