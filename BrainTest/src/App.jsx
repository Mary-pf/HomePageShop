import React from "react";
import "../public/assets/css/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
// import Journal from "./components/Journal";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Header from "./components/Header";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <>
            <Header />
            <Home />
              <Footer />
            </>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
