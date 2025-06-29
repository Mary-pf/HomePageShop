import "bootstrap/dist/css/bootstrap.min.css";
import "@/pages/magazine-page/index.css";
import Header from "@/pages/neglect/Header";
import MainImage from "@/pages/neglect/MainImage";
import Article from "@/pages/neglect/page";



const Neglect = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
};

export default Neglect;