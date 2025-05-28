import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./assets/css/style.css";
// import '../src/dashboard/assets/css/style.css'
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
// import Journal from "./components/Journal";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Header from "./components/Header";
// import AuthLayout from "./layout/auth/AuthLayout";

const Index = () => {
  return (
    <>
      <Header />
      <Home />
      <Footer />
    </>
  );
};

export default Index;
