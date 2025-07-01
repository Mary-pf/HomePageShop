"use client";

import React, { useEffect } from "react";
import InitScripts from "../components/InitScripts";
import { Provider } from "react-redux";
import { store } from "../redux/store";
import { CartProvider } from "../context/CartContext";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "animate.css";
import "@fontsource/vazir";
import "./globals.css";

export default function RootLayout({ children }) {
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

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
            {children}
          </CartProvider>
        </Provider>
        <InitScripts />
      </body>
    </html>
  );
}
