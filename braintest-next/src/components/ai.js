import "bootstrap/dist/css/bootstrap.min.css";
import "@/pages/ai/index.css";
import Header from "@/pages/ai/Header";
import MainImage from "@/pages/ai/MainImage";
import Article from "@/pages/ai/page";


const Ai = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
}

export default Ai;