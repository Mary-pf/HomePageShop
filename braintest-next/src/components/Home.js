import ExamSection from "@/layout/main/ExamSection";
import TopMain from "../layout/main/TopMain";
import Carousel from "../layout/main/Carousel";
import Test from "@/layout/main/Test";
import MindMap from "@/layout/main/MindMap";
import TimeLine from "@/layout/main/TimeLine";
import MindTest from "@/layout/main/MindTest";
import Journal from "@/components/journal";

const Home = () => {
  return (
    <main>
      <TopMain />
      <Carousel />
      <ExamSection />
      <Test />
      <MindMap />
      <TimeLine />
      <MindTest />
      <Journal />
    </main>
  );
};

export default Home;
