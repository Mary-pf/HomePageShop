"use client";

import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "@/components/Header";
import Home from "@/components/Home";
import Footer from "@/components/Footer";
// import 'vazir-font/dist/font-face.css';
import MainLayout from "@/layout/MainLayout";


export default function HomePage() {
  // useEffect(() => {
  //   import("bootstrap/dist/js/bootstrap.bundle.min.js");
  // }, []);

  return (
    <>
      <MainLayout>
      <Home />
      </MainLayout>
      
    </>
  );
}
