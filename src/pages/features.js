"use client";

import React, { useEffect, useRef, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Modal } from "react-bootstrap";
import { AiFillHome } from "react-icons/ai";
import { useRouter } from "next/navigation";

const featuresData = [
  {
    id: 1,
    title: "دکتر فاطمه ثمنی",
    // description: "با سیستم مدیریت پروژه، کارهایت را سریع‌تر انجام بده.",
    videoUrl: "https://braintest.ir/videos/Drfateme-samani.mp4",
  },
  {
    id: 2,
    title: "دکتر فاطمه فراست کیش",
    // description: "داده‌ها را بهتر تحلیل کن و تصمیم‌های هوشمندانه بگیر.",
    videoUrl: "https://braintest.ir/videos/DrFateme-farasatKish.mp4",
  },
  {
    id: 3,
    title: "دکتر حسین روزبهانی",
    // description: "با سیستم مدیریت پروژه، کارهایت را سریع‌تر انجام بده.",
    videoUrl: "https://braintest.ir/videos/DrHosseinRozbahani.mp4",
  },
  {
    id: 4,
    title: "دکتر رکسانا بهرام‌نژاد",
    // description: "داده‌ها را بهتر تحلیل کن و تصمیم‌های هوشمندانه بگیر.",
    videoUrl: "https://braintest.ir/videos/drroksana-bahramnezhad.mp4",
    
  },
  {
    id: 5,
    title: "دکتر لیلا رضاقلی‌پور",
    // description: "با سیستم مدیریت پروژه، کارهایت را سریع‌تر انجام بده.",
    videoUrl: "https://braintest.ir/videos/DrleilaRezagholipour.mov",
  },
  {
    id: 6,
    title: "دکتر سیما میرلو",
    // description: "داده‌ها را بهتر تحلیل کن و تصمیم‌های هوشمندانه بگیر.",
    videoUrl: "https://braintest.ir/videos/drsima-mirlo.mov",
  },
  {
    id: 7,
    title: "دکتر زینب میرجمالی",
    // description: "با سیستم مدیریت پروژه، کارهایت را سریع‌تر انجام بده.",
    videoUrl: "https://braintest.ir/videos/mojatama faranab-mirjamali.mp4",
  },
  // {
  //   id: 8,
  //   title: "تحلیل داده پیشرفته",
  //   description: "داده‌ها را بهتر تحلیل کن و تصمیم‌های هوشمندانه بگیر.",
  //   videoUrl: "https://braintest.ir/videos/feature8.mp4",
  // },
  // {
  //   id: 9,
  //   title: "مدیریت آسان پروژه",
  //   description: "با سیستم مدیریت پروژه، کارهایت را سریع‌تر انجام بده.",
  //   videoUrl: "https://braintest.ir/videos/feature9.mp4",
  // },
];

const Features = () => {
    const router = useRouter();
  const [activeFeature, setActiveFeature] = useState(null);
  const videoRefs = useRef({});
  const [modalVideo, setModalVideo] = useState(null);

  const toggleVideo = (id) => {
    setActiveFeature((prev) => (prev === id ? null : id));
  };

  
  const handleOpenModal = (videoUrl) => {
    setModalVideo(videoUrl);
  };

  const handleCloseModal = () => {
    setModalVideo(null);
  };

  useEffect(() => {
    featuresData.forEach((feature) => {
      const vid = videoRefs.current[feature.id];
      if (vid) {
        vid.playbackRate = 1.2;
        vid.currentTime = 0;
        const loopPreview = () => {
          if (vid.currentTime >= 5) vid.currentTime = 0;
        };
        vid.addEventListener("timeupdate", loopPreview);
        return () => vid.removeEventListener("timeupdate", loopPreview);
      }
    });
  }, []);

  useEffect(() => {
  const prevBackground = document.body.style.background;

  document.body.style.background =
    "linear-gradient(90deg, #2c3e50 0%, #425a72 48%, #84a98c)";
  
  return () => {
    document.body.style.background = prevBackground;
  };
}, []);


  return (
       <div className="container py-5" dir="rtl">
         <button
                    onClick={() => router.push("/")}
                    className="position-fixed d-flex justify-content-center align-items-center"
                    style={{
                      top: "50px",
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
      <h2 className="title text-center mb-5">
        BrainTest
        <br />
        <span style={{ fontWeight: "bold" }}>مورد اعتماد هزاران مشتری</span>
      </h2>

      <div className="row g-4">
        {featuresData.map((feature) => (
          <div key={feature.id} className="col-12 col-sm-6 col-lg-4">
            <div className="canva-card">
              <div className="video-container">
                <video
                  ref={(el) => (videoRefs.current[feature.id] = el)}
                  src={feature.videoUrl}
                  muted
                  autoPlay
                  loop
                  playsInline
                  controls={false}
                  className="preview"
                />
                <div className="video-overlay">
                  <span className="play-icon">▶</span>
                </div>
              </div>

              <div className="content">
                <h5>{feature.title}</h5>
                <p>{feature.description}</p>
                <button onClick={() => handleOpenModal(feature.videoUrl)}>
                  مشاهده کامل
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal برای نمایش ویدیو کامل */}
      <Modal show={!!modalVideo} onHide={handleCloseModal} centered size="lg" className="custom-modal">
        <Modal.Body style={{ padding: 0 }}>
          {modalVideo && (
            <video
              src={modalVideo}
              controls
              autoPlay
              style={{ width: "100%", borderRadius: "12px" }}
            />
          )}
        </Modal.Body>
      </Modal>

      <style jsx>{`
        .title {
          font-size: 2.6rem;
          font-weight: 800;
          color: #e9dfdfff;
        }

        .title span {
          font-size: 1.2rem;
          font-weight: 400;
          color: #e9dfdfff;
        }

        .canva-card {
          background: #ffffff;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          display: flex;
          flex-direction: column;
        }

        .canva-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 35px rgba(0, 0, 0, 0.08);
        }

        .video-container {
          position: relative;
          height: 200px;
          overflow: hidden;
          border-bottom: 1px solid #eee;
        }

        .preview {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: brightness(0.5);
          border-top-left-radius: 20px;
          border-top-right-radius: 20px;
        }

        .video-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(0, 0, 0, 0.2);
        }

        .play-icon {
          font-size: 2rem;
          color: #fff;
          background: rgba(0, 0, 0, 0.4);
          padding: 10px 18px;
          border-radius: 50%;
        }

        .content {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .content h5 {
          font-size: 1.2rem;
          font-weight: 700;
          margin: 0;
        }

        .content p {
          font-size: 0.95rem;
          color: #555;
        }

        .content button {
          align-self: flex-start;
          background: linear-gradient(135deg, #00c3ff, #8b34ff);
          color: #fff;
          border: none;
          border-radius: 50px;
          padding: 8px 18px;
          font-size: 0.85rem;
          font-weight: 600;
          transition: background 0.3s ease;
        }

        .content button:hover {
          background: linear-gradient(135deg, #0096d6, #265ecc);
        }

        .expanded-video {
          padding: 15px 20px 20px;
        }

         .custom-modal .modal-dialog {
    max-width: 800px; /* عرض محدود */
    max-height: 450px; /* ارتفاع محدود */
  }

  .custom-modal .modal-body {
    padding: 0;
    height: 100%;
    max-height: 450px;
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .custom-modal video {
    max-width: 100%;
    max-height: 100%;
    border-radius: 12px;
  }
      `}</style>
    </div>
  );
};

export default Features;
