"use client";

import React, { useState, useEffect, useRef } from "react";
import { BsStars } from "react-icons/bs";

const SearchBox = () => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [placeholder, setPlaceholder] = useState("");
  const wrapperRef = useRef(null);

  useEffect(() => {
    const updatePlaceholder = () => {
      if (window.innerWidth <= 768) {
        setPlaceholder("دنبال چه آزمونی هستید؟");
      } else {
        setPlaceholder("دنبال چه آزمونی هستید که شما رو بهتر بشناسه؟");
      }
    };

    updatePlaceholder();
    window.addEventListener("resize", updatePlaceholder);

    return () => window.removeEventListener("resize", updatePlaceholder);
  }, []);

  // بستن منوی پیشنهادات وقتی بیرون کلیک می‌شود
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <form className="search-wrapper" style={{marginTop: "100px"}} ref={wrapperRef}>
      {/* <div style={{ position: "relative" }}>
        <BsStars
          size={16}
          style={{
            position: "absolute",
            top: "50%",
            right: "10px",
            transform: "translateY(-50%)",
            color: "#999",
            pointerEvents: "none",
            animation: "spinZ 2s infinite ease-in-out",

            transformOrigin: "center center",
          }}
        />

        <input
          id="search-input"
          name="search"
          className="form-control pe-5"
          placeholder={placeholder}
          autoComplete="off"
          onFocus={() => setShowSuggestions(true)}
        />

        <span className="search-icon">
          <i className="fas fa-search"></i>
        </span>
      </div>

      {showSuggestions && (
        <ul className="dropdown-suggestions shadow-sm rounded-3 mt-2">
          <li>
            <i className="fas fa-children me-2 text-muted"></i> آزمون‌های کودک و
            نوجوان
          </li>
          <li>
            <i className="fas fa-user-group me-2 text-muted"></i> آزمون‌های
            بزرگسال
          </li>
          <li>
            <i className="fas fa-brain me-2 text-muted"></i> آزمون‌های تخصصی
          </li>
          <li>
            <i className="fas fa-award me-2 text-muted"></i> آزمون‌های ویژه
            مدارس
          </li>
        </ul>
      )} */}
    </form>
  );
};

export default SearchBox;
