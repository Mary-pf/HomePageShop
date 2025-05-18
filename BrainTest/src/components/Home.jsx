import React from "react";
import ExamSection from "../layout/Main/ExamSection";
import TopMain from "../layout/Main/TopMain.jsx";
import Carousel from "../layout/Main/Carousel";
import Test from "../layout/Main/Test.jsx";
import MindMap from "../layout/Main/MindMap";
import TimeLine from "../layout/Main/TimeLine.jsx";
import MindTest from "../layout/Main/MindTest.jsx";
import Journal from "./Journal";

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
}

export default Home;