import "bootstrap/dist/css/bootstrap.min.css";
import "@/pages/ai/index.css";
import Header from "@/pages/anxiety/Header";
import MainImage from "@/pages/anxiety/MainImage";
import Article from "@/pages/anxiety/page";


const Anxiety = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
}

export default Anxiety;