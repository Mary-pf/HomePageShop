"use client";

import React, { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "../redux/store";
import { CartProvider } from "../context/CartContext";
import { LoadingProvider, useLoading } from "@/context/LoadingContext";
import InitScripts from "@/components/InitScripts";
import { usePathname } from "next/navigation";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "animate.css";
import "@fontsource/vazir";
import "./globals.css";

// ✅ کنترل لودینگ بوت‌استرپ و تغییر مسیر
function AppWrapper({ children }) {
  const { showLoader, hideLoader } = useLoading();
  const pathname = usePathname();
  
  // 👇 فقط یک‌بار: لود Bootstrap JS
  // useEffect(() => {
  //   showLoader("در حال بارگذاری صفحه...");
  //   import("bootstrap/dist/js/bootstrap.bundle.min.js").finally(() => {
  //     hideLoader();
  //   });
  // }, []);
  
  // 👇 هنگام تغییر صفحه (route change)
  useEffect(() => {
    showLoader("در حال بارگذاری صفحه...");
    const timeout = setTimeout(() => {
      hideLoader();
    }, 400); // قابل تنظیم
    
    return () => clearTimeout(timeout);
  }, [pathname]);
  
  return children;
}
// useEffect(() => {
//   showLoader("در حال بارگذاری صفحه...");

//   const timeout = setTimeout(() => {
//     hideLoader();
//   }, 500); // ⬅️ می‌تونی این زمان رو تنظیم کنی

//   return () => clearTimeout(timeout);
// }, [pathname]);

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <title>BrainTest</title>
        <meta name="description" content="توضیحات سایت" />
        <link rel="icon" href="/1002832829.png" />
        <link rel="stylesheet" href="/auth/css/main.css" />
        <link rel="stylesheet" href="/auth/css/util.css" />
      </head>
      <body style={{ fontFamily: "Vazir, sans-serif" }}>
        <Provider store={store}>
          <CartProvider>
            <LoadingProvider>
              <AppWrapper>{children}</AppWrapper>
            </LoadingProvider>
          </CartProvider>
        </Provider>
        <InitScripts />
      </body>
    </html>
  );
}
