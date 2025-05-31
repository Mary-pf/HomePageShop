import React, { useState, useEffect, useRef } from "react";
import { BsStars } from "react-icons/bs";

const SearchBox = () => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [placeholder, setPlaceholder] = useState("");
  const wrapperRef = useRef(null);

  useEffect(() => {
    // تغییر placeholder بر اساس عرض صفحه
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
  
<form className="search-wrapper mt-5" ref={wrapperRef}>
  <div style={{ position: "relative" }}>
    {/* آیکون BsStars سمت راست داخل input */}
    <BsStars
      size={16}
      style={{
        position: "absolute",
        top: "50%",
        right: "10px",
        transform: "translateY(-50%)",
        color: "#999",
        pointerEvents: "none", // تا کلیک روی input کار کنه
      }}
    />
    
    {/* input با padding مناسب برای آیکون */}
    <input
      id="search-input"
      name="search"
      className="form-control pe-5" // padding-end برای جا دادن آیکون سمت راست
      placeholder={placeholder}
      autoComplete="off"
      onFocus={() => setShowSuggestions(true)}
    />

    {/* آیکون جستجو (اگر نمی‌خوای حذفش کن یا جابجاش کن) */}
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
            مدارک
          </li>
        </ul>
      )}
    </form>
  );
};

export default SearchBox;
