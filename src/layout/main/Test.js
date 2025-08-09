"use client";

import { useRouter } from "next/navigation";
import React, { useState, useEffect, useRef } from "react";

const Test = () => {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(null);
  const carouselRef = useRef(null);

  // برای تشخیص لمس انگشت
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const images = [
    "./assets/Images/2.png",
    "./assets/Images/3.png",
    "./assets/Images/4.png",
    "./assets/Images/5.png",
    "./assets/Images/a2.png",
    "./assets/Images/a6.png",
    "./assets/Images/a7.png",
    "./assets/Images/a8.png",
  ];

  const texts = [
    "مدرسه",
    "کلینیک روانشناسی",
    "روانشناس",
    "روانپزشک",
    "آزمون دهنده",
    "پایگاه سنجش",
    "پدر و مادر",
    "پژوهشگر",
  ];

  const slideCount = images.length;
  const anglePerSlide = 460 / slideCount;

  const radius = 170;
  const itemSize = 340;
  const sideItemSize = 100;
  const mobileWrapperSize = 340;
  const mobileItemSize = 150;
  const mobileSideItemSize = 50;

  const isMobile = windowWidth <= 600;
  const wrapperSize = isMobile ? mobileWrapperSize : radius * 2 + itemSize;

  const moveSlide = (direction) => {
    let newIndex = currentIndex + direction;
    if (newIndex < 0) newIndex = slideCount - 1;
    else if (newIndex >= slideCount) newIndex = 0;
    setCurrentIndex(newIndex);
  };

  const getDistance = (idx) => {
    let diff = idx - currentIndex;
    if (diff < -slideCount / 2) diff += slideCount;
    else if (diff > slideCount / 2) diff -= slideCount;
    return diff;
  };

  // رویدادهای لمس
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const diff = touchStartX.current - touchEndX.current;

    if (Math.abs(diff) > 50) {
      if (diff > 0) moveSlide(1);
      else moveSlide(-1);
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <div>
      <h4 style={{ marginBottom: "2rem" }} className="text-center">
        از کجا شروع کنم؟
      </h4>
      <hr className="hr mx-auto" />

      <section
        className="test"
        style={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          justifyContent: "center",
          alignItems: "center",
          height: isMobile ? "auto" : "360px",
          paddingTop: "10px",
          paddingBottom: "10px",
        }}
      >
        {!isMobile && (
          <button className="btn-arrow" onClick={() => moveSlide(-1)}>
            &#10094;
          </button>
        )}

        <div
          className="carousel-wrapper"
          ref={carouselRef}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          style={{
            position: "relative",
            width: wrapperSize,
            height: wrapperSize,
            borderRadius: "50%",
            perspective: "1000px",
            overflowX: "hidden",
            overflowY: "visible",
            touchAction: "pan-y",
          }}
        >
          <div
            className="carousel-items"
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              transformStyle: "preserve-3d",
              transition: "transform 1.5s ease",
            }}
          >
            {images.map((src, idx) => {
              const dist = getDistance(idx);
              const angle = dist * anglePerSlide;
              const rad = (angle * Math.PI) / 180;
              const radiusUsed = isMobile
                ? mobileWrapperSize / 2 - mobileItemSize / 2
                : radius;
              const x = radiusUsed * Math.sin(rad);
              const z = radiusUsed * Math.cos(rad);

              const size =
                dist === 0
                  ? isMobile
                    ? mobileItemSize
                    : itemSize
                  : Math.abs(dist) === 1
                  ? isMobile
                    ? mobileSideItemSize
                    : sideItemSize
                  : isMobile
                  ? mobileSideItemSize - 10
                  : sideItemSize - 20;

              const rotationY = dist === 1 ? 50 : dist === -1 ? -50 : 0;
              const opacity = Math.abs(dist) > 2 ? 0 : 1;
              const pointerEvents = Math.abs(dist) > 2 ? "none" : "auto";
              const offsetX = x + dist * (isMobile ? 40 : 80);

              return (
                <div
                  key={idx}
                  style={{
                    position: "absolute",
                    left: `calc(50% + ${offsetX}px - ${size / 2}px)`,
                    top: `calc(50% - ${size / 2}px)`,
                    width: `${size}px`,
                    height: `${size}px`,
                    textAlign: "center",
                    opacity,
                    pointerEvents,
                    transition: "all 1.5s ease",
                    cursor: "pointer",
                    zIndex: dist === 0 ? 10 : 1,
                    userSelect: "none",
                  }}
                  onClick={() => setCurrentIndex(idx)}
                >
                  <div
                    className="image-wrapper"
                    style={{
                      position: "relative",
                      width: "100%",
                      height: "100%",
                      borderRadius: "50%",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      overflow: "hidden",
                    }}
                  >
                    {dist === 0 && (
                      <div
                        className="image-ring"
                        style={
                          idx === 4 ? { width: "90%", height: "110%" } : {}
                        }
                      />
                    )}
                    <img
                      loading="lazy"
                      src={src}
                      alt={`slide-${idx}`}
                      style={{
                        width: "100%",
                        height: "100%",
                        borderRadius: "50%",
                        objectFit: "cover",
                        filter: dist === 0 ? "none" : "grayscale(30%)",
                        transform: `translateZ(${z}px) rotateY(${rotationY}deg)`,
                        transition: "all 1.5s ease",
                        backgroundColor: "transparent",
                        zIndex: 2,
                        position: "relative",
                      }}
                      onClick={() =>
                        window.open(
                          "https://portal.braintest.ir/authentication/",
                          "_blank",
                          "noopener,noreferrer"
                        )
                      }
                    />
                  </div>
                  <div
                    className={`text-color ${
                      dist === 0 ? "main" : "secondary"
                    }`}
                    style={{
                      marginTop: "8px",
                      fontWeight: dist === 0 ? 700 : 500,
                      fontSize: dist === 0 ? "1.2rem" : "1rem",
                      userSelect: "none",
                    }}
                  >
                    {texts[idx]}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {!isMobile && (
          <button className="btn-arrow" onClick={() => moveSlide(1)}>
            &#10095;
          </button>
        )}

        {isMobile && (
          <div
            className="mobile-arrows"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: wrapperSize,
              marginTop: "0.5rem",
            }}
          >
            <button
              className="btn-arrow"
              style={{
                margin: "0",
                padding: "8px 12px",
                border: "none",
                backgroundColor: "transparent",
                fontSize: "1.5rem",
                cursor: "pointer",
              }}
              onClick={() => moveSlide(-1)}
            >
              &#10094;
            </button>
            <button
              className="btn-arrow"
              style={{
                margin: "0",
                padding: "8px 12px",
                border: "none",
                backgroundColor: "transparent",
                fontSize: "1.5rem",
                cursor: "pointer",
              }}
              onClick={() => moveSlide(1)}
            >
              &#10095;
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default Test;
