"use client";

import React, { useState, useEffect, useMemo } from "react";
import Courses from "@/pages/Courses";
import CognitiveMap from "@/pages/CognitiveMap";
// import Key from "@/layout/key/Key";
// import VIP from "@/layout/vip/Vip";
import { CartProvider } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import { AiFillHome } from "react-icons/ai";



const Shop = () => {
  // استفاده از useMemo برای جلوگیری از ساخت دوباره‌ی tabs در هر رندر
  const tabs = useMemo(
    () => [
      "VIPاشتراک",
      "خرید کلید",
      "نقشه‌های شناخت",
      "آزمون های روانشناختی",
    ],
    []
  );
const router = useRouter();

  const [activeTab, setActiveTab] = useState("آزمون های روانشناختی");

  useEffect(() => {
    const storedTab = localStorage.getItem("activeTab");
    if (storedTab && tabs.includes(storedTab)) {
      setActiveTab(storedTab);
    }
  }, [tabs]);

  useEffect(() => {
    localStorage.setItem("activeTab", activeTab);
  }, [activeTab]);

  const renderTabContent = () => {
    switch (activeTab) {
      case "آزمون های روانشناختی":
        return <Courses />;
      case "نقشه‌های شناخت":
        return <CognitiveMap />;
      // case "خرید کلید":
      //   return <Key />;
      // case "VIPاشتراک":
      //   return <VIP />;
      default:
        return null;
    }
  };

  return (
    <CartProvider>
      <div className="mb-4" dir="ltr">
        {/* دکمه خانه شناور */}
<button
  onClick={() => router.push("/")}
  className="position-fixed d-flex justify-content-center align-items-center"
  style={{
    top: "160px",
    right: "20px",
    width: "55px",
    height: "55px",
    borderRadius: "50%",
    border: "2px solid #666",
    backgroundColor: "#fff",
    zIndex: 1050,
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    cursor: "pointer",
  }}
  aria-label="خانه"
>
        <AiFillHome size={24} />
</button>

        <div
          className="d-flex flex-wrap shop-color justify-content-center gap-2 sticky-top-tabs shadow-sm"
          style={{
            position: "sticky",
            background: "#fef8f6",
            top: 0,
            zIndex: 1000,
            backgroundColor: "white",
            padding: "2px 0 6px 0",
            borderBottom: "1px solid #ccc",
          }}
        >
          {tabs.map((tab) => (
            <div
              key={tab}
              className={`tab-item px-3 py-2 text-nowrap rounded ${
                activeTab === tab ? "active-tab" : ""
              }`}
              onClick={() => setActiveTab(tab)}
              role="button"
              style={{ minWidth: "240px", textAlign: "center" }}
            >
              {tab}
            </div>
          ))}
        </div>

        <div style={{ marginTop: "20px" }} />

        <div className="w-100">{renderTabContent()}</div>
      </div>
    </CartProvider>
  );
};

export default Shop;
