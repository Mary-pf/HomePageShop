import "bootstrap/dist/css/bootstrap.min.css";
import "@/pages/magazine-page/index.css";
import Header from "@/pages/organization/Header";
import MainImage from "@/pages/organization/MainImage";
import Article from "@/pages/organization/page";


const Organization = () => {
  return (
    <div className="magazine-container">
      <Header />
      <MainImage />
      <Article />
    </div>
  );
};

export default Organization;