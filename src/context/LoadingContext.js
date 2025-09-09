"use client";

import React, { createContext, useState, useContext, useEffect } from "react";
import { useRouter } from "next/navigation"; // اگه App Router استفاده میکنی
import FullScreenLoader from "@/components/FullScreenLoader";

const LoadingContext = createContext({
  showLoader: () => {},
  hideLoader: () => {},
});

export const useLoading = () => useContext(LoadingContext);

export const LoadingProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [text, setText] = useState("در حال بارگذاری...");
  const router = useRouter();

  const showLoader = (message = "در حال بارگذاری...") => {
    setText(message);
    setIsLoading(true);
  };

  const hideLoader = () => setIsLoading(false);

  // ✅ هندل کردن تغییر صفحات
  useEffect(() => {
    // وقتی ناوبری شروع شد
    const handleStart = () => showLoader("در حال انتقال...");
    // وقتی ناوبری کامل شد
    const handleComplete = () => hideLoader();

    // در App Router متد آماده نداریم → باید history رو گوش کنیم
    // برای همین از رویدادهای window استفاده می‌کنیم
    window.addEventListener("beforeunload", handleStart);
    window.addEventListener("popstate", handleStart);

    // هر بار route عوض شد
    router.prefetch && handleComplete();

    return () => {
      window.removeEventListener("beforeunload", handleStart);
      window.removeEventListener("popstate", handleStart);
    };
  }, [router]);

  return (
    <LoadingContext.Provider value={{ showLoader, hideLoader }}>
      {isLoading && <FullScreenLoader text={text} />}
      {children}
    </LoadingContext.Provider>
  );
};
