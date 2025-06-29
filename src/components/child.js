import "bootstrap/dist/css/bootstrap.min.css";
import "@/pages/magazine-page/index.css";
import Header from "@/pages/child/Header";
import MainImage from "@/pages/child/MainImage";
import Article from "@/pages/child/page";


const Child = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
}

export default Child;