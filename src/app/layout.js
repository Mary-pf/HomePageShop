"use client";

import InitScripts from "../components/InitScripts";
import "./globals.css";

import { Provider } from "react-redux";
import { store } from "../redux/store";
import { CartProvider } from "../context/CartContext";
import Script from "next/script";

// export const metadata = {
//   title: 'عنوان سایت',
//   description: 'توضیحات سایت',
//   icons: {
//     icon: '/1002832829.png',
//   },
// }


export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
      <title>عنوان سایت</title>
        <meta name="description" content="توضیحات سایت" />
        <link rel="icon" href="/1002832829.png" />
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
          rel="stylesheet"
        />
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons/font/bootstrap-icons.css"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Vazir&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" type="image/svg+xml" href="/vite.svg" />
        <link rel="stylesheet" href="/auth/css/main.css" />
        <link rel="stylesheet" href="/auth/css/util.css" />
      </head>
      <body>
        <Provider store={store}>
          <CartProvider>
            {children}
            {/* <Script
              src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/bootstrap.bundle.min.js"
              strategy="beforeInteractive"
            /> */}
          </CartProvider>
        </Provider>
        <InitScripts />
      </body>
    </html>
  );
}
