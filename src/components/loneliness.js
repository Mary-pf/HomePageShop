import "bootstrap/dist/css/bootstrap.min.css";
import "@/pages/magazine-page/index.css";
import Header from "@/pages/loneliness/Header";
import MainImage from "@/pages/loneliness/MainImage";
import Article from "@/pages/loneliness/page";



const Loneliness = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
};

export default Loneliness;