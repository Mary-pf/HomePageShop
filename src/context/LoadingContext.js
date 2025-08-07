"use client";

import React, { createContext, useState, useContext } from "react";
import FullScreenLoader from "@/components/FullScreenLoader";

// ایجاد Context با مقدار اولیه امن
const LoadingContext = createContext({
  showLoader: () => {},
  hideLoader: () => {},
});

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error("useLoading must be used within a LoadingProvider");
  }
  return context;
};

export const LoadingProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [text, setText] = useState("در حال بارگذاری...");

  const showLoader = (message = "در حال بارگذاری...") => {
    setText(message);
    setIsLoading(true);
  };

  const hideLoader = () => {
    setIsLoading(false);
  };

  return (
    <LoadingContext.Provider value={{ showLoader, hideLoader }}>
      {isLoading && <FullScreenLoader text={text} />}
      {children}
    </LoadingContext.Provider>
  );
};
