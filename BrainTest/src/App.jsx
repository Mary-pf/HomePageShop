import React from "react";
import SignUp from "./pages/sign-Up/SignUp";
import Index from ".";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/auth/Login";
import ArticlePage from "./components/ArticlePage";
import ParentTitle from "./components/ParentTitle";
import Article2 from "./components/Article2";
import Depression from "./components/DepressionArticle";
import Happy from "./components/happyArticle";
import ADHDArticle from "./components/ADHDArticle";
import Personality from "./components/PersonalityArticle";
import Otism from "./components/OtismArticle";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signUp" element={<SignUp />} />
      <Route path="/article" element={<ArticlePage />}/>
      <Route path="/parentTitle" element={<ParentTitle />}/>
      <Route path="/2" element={<Article2 />}/>
      <Route path="/3" element={<Depression />}/>
      <Route path="/4" element={<Happy />}/>
      <Route path="/5" element={<ADHDArticle />}/>
      <Route path="/6" element={<Personality />}/>
      <Route path="/7" element={<Otism />}/>

    </Routes>
  );
};

export default App;
