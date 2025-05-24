import React from "react";
import SignUp from "./pages/sign-Up/SignUp";
import Index from ".";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/auth/Login";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signUp" element={<SignUp />} />
    </Routes>
  );
};

export default App;
