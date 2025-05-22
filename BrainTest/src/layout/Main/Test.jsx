import React, { useState, useEffect, useRef } from "react";

const Test = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef(null);

  useEffect(() => {
    const handleWheel = (e) => {
      if (currentIndex < images.length - 1 && currentIndex > 0) {
        e.preventDefault();
      }

      if (e.deltaY > 0) {
        moveSlide(1);
      } else if (e.deltaY < 0) {
        moveSlide(-1);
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
  const itemSize = 140;
  const sideItemSize = 100;

  const anglePerSlide = 360 / slideCount;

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

  return (
    <>
      <h4 style={{marginBottom:"2rem"}}>از کجا شروع کنم؟ </h4>
      <hr style={{ width: "40rem", color: "#fff" }} />

      <section
        className="test"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "360px",
          paddingTop: "10px",
          paddingBottom: "10px",
        }}
      >
        <button
          className="btn-arrow"
          onClick={() => moveSlide(-1)}
          style={{
            fontSize: "2.2rem",
            marginRight: "60px",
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
            width: radius * 2 + itemSize,
            height: radius * 2 + itemSize + 60,
            borderRadius: "50%",
            perspective: "1000px",
            overflow: "visible",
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

              const x = radius * Math.sin(rad);
              const z = radius * Math.cos(rad);

              // سایز بر اساس فاصله
              const size =
                dist === 0
                  ? itemSize
                  : Math.abs(dist) === 1
                    ? sideItemSize
                    : sideItemSize - 20;

              let rotationY = 0;
              if (dist === 1) rotationY = 50;
              else if (dist === -1) rotationY = -50;

              // فقط ۵ آیتم نمایش داده شود
              const opacity = Math.abs(dist) > 2 ? 0 : 1;
              const pointerEvents = Math.abs(dist) > 2 ? "none" : "auto";

              const offsetX = x + dist * 80;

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
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "50%",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      boxShadow:
                        dist === 0
                          ? "2px 20px 10px rgba(0,0,0,0.3)"
                          : "0 4px 8px rgba(0,0,0,0.1)",
                    }}
                  >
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
                      }}
                    />
                  </div>
                  <div
                    style={{
                      marginTop: "8px",
                      color: dist === 0 ? "#000" : "#666",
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
            marginLeft: "60px",
            paddingRight: "20px",
          }}
        >
          &#10095;
        </button>
      </section>
    </>
  );
};

export default Test;
