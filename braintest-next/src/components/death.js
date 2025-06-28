import "bootstrap/dist/css/bootstrap.min.css";
import "@/pages/magazine-page/index.css";
import Header from "@/pages/death/Header";
import MainImage from "@/pages/death/MainImage";
import Article from "@/pages/death/page";


const Death = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
};

export default Death;