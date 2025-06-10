import React from "react";
import ExamSection from "../layout/Main/ExamSection";
import TopMain from "../layout/Main/TopMain.js";
import Carousel from "../layout/Main/Carousel";
import Test from "../layout/Main/Test.js";
import MindMap from "../layout/Main/MindMap";
import TimeLine from "../layout/Main/TimeLine.js";
import MindTest from "../layout/Main/MindTest.js";
// import Journal from "./Journal";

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
