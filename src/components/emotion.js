import "bootstrap/dist/css/bootstrap.min.css";
import "@/pages/magazine-page/index.css";
import Header from "@/pages/emotion/Header";
import MainImage from "@/pages/emotion/MainImage";
import Article from "@/pages/emotion/page";



const Emotion = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
};

export default Emotion;