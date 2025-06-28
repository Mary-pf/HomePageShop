import "bootstrap/dist/css/bootstrap.min.css";
import "@/pages/magazine-page/index.css";
import Header from "@/pages/suicide/Header";
import MainImage from "@/pages/suicide/MainImage";
import Article from "@/pages/suicide/page";



const Suicide = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
};

export default Suicide;