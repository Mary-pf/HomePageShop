import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import WOW from "wowjs";
import "animate.css/animate.min.css";
import { useNavigate } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const Carousel = () => {
  const carouselRef = useRef(null);
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/article");
  };

  useEffect(() => {
    // Initialize WOW.js
    new WOW.WOW().init();

    const images = carouselRef.current.querySelectorAll(".carousel-item img");

    images.forEach((img, i) => {
      // انیمیشن جابه‌جایی چپ-راست با اسکرول
      gsap.fromTo(
        img,
        {
          x: i === 1 ? 0 : i % 2 === 0 ? -100 : 100, // وسطی بدون جابجایی، کناری‌ها به چپ یا راست
          opacity: 0.6,
          scale: 0.8,
          borderRadius: "30px", // گردی گوشه‌ها
          filter: "brightness(0.8)",
        },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          filter: "brightness(1)",
          borderRadius: "10px",
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: img,
            start: "top 80%",
            end: "bottom 60%",
            scrub: true,
          },
        },
      );
    });
  }, []);

  return (
    <>
      <div className="custom-divider">
        <span className="icon">
          <i className="fas fa-brain"></i>
        </span>
      </div>

      <section className="carousel" ref={carouselRef}>
        <div id="carouselExampleIndicators" className="carousel slide">
          <div className="carousel-indicators">
            <button
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to="0"
              className="active"
              aria-current="true"
              aria-label="Slide 1"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to="1"
              aria-label="Slide 2"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to="2"
              aria-label="Slide 3"
            ></button>
          </div>

          <div className="carousel-inner rounded-3">
            <div
              className="carousel-item active wow animate__animated animate__fadeIn"
              data-wow-duration="1s"
            >
              <img
                src="./assets/Images/bnr3.jpeg"
                className="d-block w-100"
                alt="Slide 1"
                style={{ borderRadius: "15px", cursor: "pointer" }}
                onClick={handleClick}
              />
            </div>
            <div
              className="carousel-item wow animate__animated animate__fadeIn"
              data-wow-duration="1s"
            >
              <img
                src="./assets/Images/bnr2.png"
                className="d-block w-100"
                alt="Slide 2"
                style={{ borderRadius: "15px", cursor: "pointer" }}
              />
            </div>
            <div
              className="carousel-item wow animate__animated animate__fadeIn"
              data-wow-duration="1s"
            >
              <img
                src="./assets/Images/bnr1.png"
                className="d-block w-100"
                alt="Slide 3"
                style={{ borderRadius: "15px", cursor: "pointer" }}
              />
            </div>
          </div>

          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide="prev"
          >
            <span
              className="carousel-control-prev-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">قبلی</span>
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide="next"
          >
            <span
              className="carousel-control-next-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">بعدی</span>
          </button>
        </div>
      </section>

      <div className="custom-divider">
        <span style={{ fontWeight: 600, fontSize: "18px" }}>BrainTest</span>
      </div>
    </>
  );
};

export default Carousel;
