import "bootstrap/dist/css/bootstrap.min.css";
import "@/pages/magazine-page/index.css";
import Header from "@/pages/brain/Header";
import MainImage from "@/pages/brain/MainImage";
import Article from "@/pages/brain/page";


const Brain = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
}

export default Brain;