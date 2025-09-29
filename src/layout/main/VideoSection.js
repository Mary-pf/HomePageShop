"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import Link from "next/link";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const items = [
  { id: "1", imgUrl: "/images/Drfateme-samani.jpg" },
  { id: "2", imgUrl: "/images/mojatama faranab-mirjamali.jpg" },
  { id: "3", imgUrl: "/images/drsima-mirlo.jpg" },
  { id: "4", imgUrl: "/images/DrleilaRezagholipour.jpg" },
  { id: "5", imgUrl: "/images/DrHosseinRozbahani.jpg" },
//   { id: "6", imgUrl: "/images/drroksana-bahramnezhad.jpg" },
//   { id: "7", imgUrl: "/images/DrHosseinRozbahani.jpg" },
];

export default function ImageSwiper() {
  return (
    <>
      <Swiper
        slidesPerView={3}
        spaceBetween={30}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Pagination, Navigation]}
        className="mySwiper"
        style={{ padding: "40px", height: "800px" }}
      >
        {items.map(({ id, imgUrl }) => (
          <SwiperSlide key={id}>
            <Link href="/features" className="image-card">
              <div className="image-container">
                <img src={imgUrl} alt={`Thumbnail ${id}`} className="image-preview" />
                <div className="image-overlay">
                  <span className="play-icon">▶</span>
                </div>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="more-button-wrapper">
        <Link href="/features">
          <button className="more-button">مشاهده بیشتر</button>
        </Link>
      </div>

      <style jsx>{`
        .mySwiper {
          max-width: 1200px;
          margin: auto;
          padding: 40px 20px;
          box-sizing: border-box;
        }

        .swiper-slide {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 180px;
        }

        .image-card {
          position: relative;
          display: block;
          width: 100%;
          height: 180px;
          border-radius: 12px;
          overflow: hidden;
          cursor: pointer;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .image-card:hover {
          transform: scale(1.05);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
          z-index: 10;
        }

        .image-container {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 12px;
          overflow: hidden;
        }

        .image-preview {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: brightness(0.7);
          transition: filter 0.3s ease;
          display: block;
          border-radius: 12px;
        }

        .image-card:hover .image-preview {
          filter: brightness(1);
        }

        .image-overlay {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          // pointer-events: none;
          user-select: none;
        }

        .play-icon {
          font-size: 3rem;
          color: white;
          text-shadow: 0 0 10px rgba(0, 0, 0, 0.7);
        }

        .more-button-wrapper {
          max-width: 1200px;
          margin: 20px auto 0 auto;
          padding: 0 20px;
          box-sizing: border-box;
          text-align: center;
        }

        .more-button {
          background-color: #082649ff;
          border: none;
          color: white;
          padding: 12px 24px;
          border-radius: 8px;
          font-size: 1rem;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }

        .more-button:hover {
          background-color: #005bb5;
        }
      `}</style>
    </>
  );
}
