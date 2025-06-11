"use client";

import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "@/components/Header";
import Home from "@/components/Home";
import Footer from "@/components/Footer";

export default function HomePage() {
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <>
      <Header />
      <Home />
      <Footer />
    </>
  );
}
