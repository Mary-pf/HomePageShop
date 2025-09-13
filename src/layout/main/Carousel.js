"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "animate.css/animate.min.css";
import { useRouter } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

const Carousel = () => {
  const carouselRef = useRef(null);
  const router = useRouter();

  const handleClick = () => {
    router.push("/article");
  };

  useEffect(() => {
    // فقط در کلاینت WOW را ایمپورت و اجرا کن
    import("wowjs").then((mod) => {
      const wow = new mod.WOW();
      wow.init();
    });

    const images = carouselRef.current?.querySelectorAll(".carousel-item img") || [];

    images.forEach((img) => {
      gsap.fromTo(
        img,
        {
          opacity: 0.6,
          scale: 0.9,
          borderRadius: "30px",
          filter: "brightness(0.8)",
        },
        {
          opacity: 1,
          scale: 1,
          filter: "brightness(1)",
          borderRadius: "10px",
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: img,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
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
            <button
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to="3"
              aria-label="Slide 4"
            ></button>
          </div>

          <div className="carousel-inner rounded-3">
            <div className="carousel-item active wow animate__animated animate__fadeIn" data-wow-duration="1s">
              <img  loading="lazy"
                src="/assets/Images/bnr3.jpeg"
                className="d-block w-100"
                alt="Slide 1"
                style={{ borderRadius: "15px", cursor: "pointer" }}
                onClick={handleClick}
              />
            </div>
            {/* <div className="carousel-item active wow animate__animated animate__fadeIn" data-wow-duration="1s">
              <a href="https://rah.braintest.ir/" target="_blank" rel="noopener noreferrer">

              <img  loading="lazy"
                src="/images/1002836811.jpg"
                className="d-block w-100"
                alt="Slide 2"
                style={{ borderRadius: "15px", cursor: "pointer" }}
              />
                </a>
            </div> */}
            <div className="carousel-item wow animate__animated animate__fadeIn" data-wow-duration="1s">
              <img  loading="lazy"
                src="/assets/Images/bnr2.png"
                className="d-block w-100"
                alt="Slide 3"
                style={{ borderRadius: "15px", cursor: "pointer" }}
              />
            </div>
            <div className="carousel-item wow animate__animated animate__fadeIn" data-wow-duration="1s">
              <img  loading="lazy"
                src="/assets/Images/bnr1.png"
                className="d-block w-100"
                alt="Slide 4"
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
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">قبلی</span>
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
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
