import ExamSection from "@/layout/main/ExamSection";
import TopMain from "@/layout/main/TopMain";
import Carousel from "@/layout/main/Carousel";
import Test from "@/layout/main/Test";
import MindMap from "@/layout/main/MindMap";
import TimeLine from "@/layout/main/TimeLine";
import MindTest from "@/layout/main/MindTest";
import Journal from "@/components/journal";
import { useRef } from "react";
import VideoSwiper from "@/layout/main/VideoSection";

const Home = () => {
  const targetRef = useRef(null);

  const handleScroll = () => {
    targetRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  
  return (
    <main>
      <TopMain onScrollClick={handleScroll} />
      <Carousel />
      <VideoSwiper />
      <ExamSection ref={targetRef} />
      <Test />
      <MindMap />
      <TimeLine />
      <MindTest />
      <Journal />
    </main>
  );
};

export default Home;
