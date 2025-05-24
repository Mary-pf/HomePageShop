import React, { useState, useEffect, useRef } from "react";

const Test = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const carouselRef = useRef(null);
  const scrollDeltaRef = useRef(0);
  const scrollThreshold = 200;

  useEffect(() => {
    const handleWheel = (e) => {
      e.preventDefault();

      scrollDeltaRef.current += e.deltaY;

      if (scrollDeltaRef.current >= scrollThreshold) {
        moveSlide(1);
        scrollDeltaRef.current = 0;
      } else if (scrollDeltaRef.current <= -scrollThreshold) {
        moveSlide(-1);
        scrollDeltaRef.current = 0;
      }
    };

    const carousel = carouselRef.current;
    if (carousel) {
      carousel.addEventListener("wheel", handleWheel, { passive: false });
    }

    return () => {
      if (carousel) {
        carousel.removeEventListener("wheel", handleWheel);
      }
    };
  }, [currentIndex]);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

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
  const radius = 170;
  const itemSize = 340;
  const sideItemSize = 100;

  // اندازه ها برای موبایل کوچکتر
  const mobileWrapperSize = 300;
  const mobileItemSize = 150;
  const mobileSideItemSize = 50;

  const anglePerSlide = 460 / slideCount;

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

  // محاسبه عرض و ارتفاع بسته به سایز صفحه
  const wrapperWidth =
    windowWidth <= 600 ? mobileWrapperSize : radius * 2 + itemSize;
  const wrapperHeight =
    windowWidth <= 600 ? mobileWrapperSize : radius * 2 + itemSize + 60;

  return (
    <div>
      <h4 style={{ marginBottom: "2rem" }}>از کجا شروع کنم؟ </h4>
      <hr className="hr" />

      <section
        className="test"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: windowWidth <= 600 ? "auto" : "360px",
          paddingTop: "10px",
          paddingBottom: "10px",
        }}
      >
        <button
          className="btn-arrow"
          onClick={() => moveSlide(-1)}
          style={{
            fontSize: "2.2rem",
            marginRight: windowWidth <= 600 ? "20px" : "60px",
            paddingLeft: "20px",
          }}
        >
          &#10094;
        </button>
        <div
          className="carousel-wrapper"
          ref={carouselRef}
          style={{
            position: "relative",
            width: wrapperWidth,
            height: wrapperHeight,
            borderRadius: "50%",
            perspective: "1000px",
            overflowX: "hidden",
            overflowY: "visible",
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

              const radiusUsed =
                windowWidth <= 600
                  ? mobileWrapperSize / 2 - mobileItemSize / 2
                  : radius;
              const x = radiusUsed * Math.sin(rad);
              const z = radiusUsed * Math.cos(rad);

              // سایز بر اساس فاصله
              const size =
                dist === 0
                  ? windowWidth <= 600
                    ? mobileItemSize
                    : itemSize
                  : Math.abs(dist) === 1
                    ? windowWidth <= 600
                      ? mobileSideItemSize
                      : sideItemSize
                    : windowWidth <= 600
                      ? mobileSideItemSize - 10
                      : sideItemSize - 20;

              let rotationY = 0;
              if (dist === 1) rotationY = 50;
              else if (dist === -1) rotationY = -50;

              // فقط ۵ آیتم نمایش داده شود
              const opacity = Math.abs(dist) > 2 ? 0 : 1;
              const pointerEvents = Math.abs(dist) > 2 ? "none" : "auto";

              const offsetX = x + dist * (windowWidth <= 600 ? 40 : 80);

              return (
                <div
                  key={idx}
                  style={{
                    position: "absolute",
                    left: `calc(50% + ${offsetX}px - ${size / 2}px)`,
                    top: `calc(50% - ${size / 2}px)`,
                    width: `${size}px`,
                    textAlign: "center",
                    opacity: opacity,
                    pointerEvents: pointerEvents,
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
                    }}
                  >
                    {dist === 0 && (
                      <div
                        className="image-ring"
                        style={
                          idx === 4
                            ? { width: "90%", height: "110%" } // بزرگتر کردن حلقه فقط برای عکس a2.png
                            : {}
                        }
                      />
                    )}
                    <img
                      src={src}
                      alt={`slide-${idx}`}
                      style={{
                        width: "80%",
                        height: "80%",
                        borderRadius: "50%",
                        objectFit: "cover",
                        filter: dist === 0 ? "none" : "grayscale(30%)",
                        transform: `translateZ(${z}px) rotateY(${rotationY}deg)`,
                        transition: "all 1.5s ease",
                        backgroundColor: "transparent",
                        zIndex: 2,
                        position: "relative",
                      }}
                    />
                  </div>
                  <div
                    className={`text-color ${dist === 0 ? "main" : "secondary"}`}
                    style={{
                      marginTop: "8px",
                      fontWeight: dist === 0 ? "700" : "500",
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

        <button
          className="btn-arrow"
          onClick={() => moveSlide(1)}
          style={{
            fontSize: "2.2rem",
            marginLeft: windowWidth <= 600 ? "20px" : "60px",
            paddingRight: "20px",
          }}
        >
          &#10095;
        </button>
      </section>
    </div>
  );
};

export default Test;
