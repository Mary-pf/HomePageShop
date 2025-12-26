import Link from "next/link";

const Footer = () => {
  return (
    <footer dir="rtl">
      <div className="container pt-4">
        <div className="row">
          {/* درباره ما */}
          <div className="about col-12 col-md-6 col-lg-3 text-light text-center text-md-end mb-4 mb-md-0">
            <h4 className="mb-2 footer-header">درباره ما</h4>
            <p className="mb-4 ms-md-4" style={{ textAlign: "justify" }}>
              مجموعه تست مغز ارائه‌دهنده تست‌های روانشناسی و شناختی به صورت
              آنلاین در بستر وب است. ما با گسترش و توسعه مداوم این تست‌ها، امکان
              ارزیابی هرچه دقیق‌تر شاخصه‌های شناختی را فراهم می‌کنیم. هدف ما
              تشخیص وضعیت فعلی، ارتقا و رشد شاخصه‌ها و بهبود فرآیندهای شناختی
              افراد از طریق فراهم سازی ارتباط موثر میان کلینیک‌ها، متخصصین،
              مدیران مجموعه‌ها و مراجعان است.
            </p>
          </div>

          <div className="col-12 col-md-6 col-lg-3 mb-4">
            <h6 className="fw-bold footer-header mb-3">بخش های وبسایت</h6>
            <ul className="list-unstyled footer-list">
              <li>
                <Link className="footer-link" href="/rules">
                  قوانین و مقررات
                </Link>
              </li>
              <li className="mt-2 mb-3">
                <Link className="footer-link text-nowrap" href="/privacy">
                  سیاست حفاظت از اطلاعات شخصی
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-12 col-md-6 col-lg-3 mb-4">
            <h6 className="fw-bold footer-header mb-3">همکاران ما</h6>
            <ul className="list-unstyled footer-list">
              {[
                {
                  src: "/assets/Images/logoSharif.png",
                  alt: "لوگوی دانشگاه صنعتی شریف",
                  text: "دانشگاه صنعتی شریف",
                  href: "https://www.sharif.ir/",
                },
                {
                  src: "/assets/Images/logoAmirKabir.png",
                  alt: "لوگوی دانشگاه صنعتی امیرکبیر",
                  text: "دانشگاه صنعتی امیرکبیر",
                  href: "https://aut.ac.ir/",
                },
                {
                  src: "/assets/Images/logo1.png",
                  alt: "لوگوی کلینیک مغز و شناخت",
                  text: "کلینیک مغز و شناخت",
                  href: "https://bcclinic.ir/",
                },
              ].map(({ src, alt, text, href }, i) => (
                <li key={i} className="d-flex align-items-center mt-3">
                  <img
                    src={src}
                    alt={alt}
                    loading="lazy"
                    style={{
                      maxWidth: "40px",
                      height: "auto",
                      marginLeft: "8px",
                    }}
                  />
                  <Link className="footer-link" href={href} target="_blank">
                    {text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
{/* call */}
          <div className="col-12 col-md-6 col-lg-3 mb-4">
            <h6 className="fw-bold footer-header mb-3">ارتباط با ما</h6>
            <ul className="list-unstyled text-light">
              <li className="d-flex align-items-center justify-content-center justify-content-md-start gap-1">
                <span className="pt-1 pe-0 d-flex align-items-center">
                  <svg
                    className="text-light"
                    width="17"
                    height="15"
                    viewBox="0 0 17 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M15.5632 4.17184C15.4183 3.54105 15.2294 3.0782 15.0064 2.72729C14.2794 3.41662 13.3594 4.25301 12.3603 4.98727C10.9828 5.99965 9.61574 6.69415 8.50008 6.69415C7.38443 6.69415 6.01733 5.99965 4.63986 4.98727C3.64079 4.25301 2.72075 3.41662 1.99377 2.72729C1.77081 3.0782 1.58187 3.54105 1.437 4.17184C1.43013 4.20176 1.42338 4.23196 1.41675 4.26247C2.07618 4.86961 2.86033 5.55149 3.70121 6.1695C5.10702 7.2027 6.83246 8.18184 8.50008 8.18184C10.1677 8.18184 11.8931 7.2027 13.299 6.1695C14.1398 5.55149 14.924 4.86961 15.5834 4.26246C15.5768 4.23196 15.57 4.20176 15.5632 4.17184Z"
                      fill="currentColor"
                    />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M0 7.5C0 13.6762 1.50025 15 8.5 15C15.4997 15 17 13.6762 17 7.5C17 1.32375 15.4997 0 8.5 0C1.50025 0 0 1.32375 0 7.5ZM8.5 13.75C6.7824 13.75 5.49884 13.6672 4.5262 13.4764C3.56964 13.2889 3.0028 13.0139 2.62683 12.6822C2.25086 12.3505 1.9393 11.8503 1.72671 11.0063C1.51055 10.1481 1.41667 9.01553 1.41667 7.5C1.41667 5.98447 1.51055 4.85192 1.72671 3.99371C1.9393 3.14968 2.25086 2.64953 2.62683 2.31779C3.0028 1.98605 3.56964 1.71115 4.5262 1.52357C5.49884 1.33284 6.7824 1.25 8.5 1.25C10.2176 1.25 11.5012 1.33284 12.4738 1.52357C13.4304 1.71115 13.9972 1.98605 14.3732 2.31779C14.7491 2.64953 15.0607 3.14968 15.2733 3.99371C15.4895 4.85192 15.5833 5.98447 15.5833 7.5C15.5833 9.01553 15.4895 10.1481 15.2733 11.0063C15.0607 11.8503 14.7491 12.3505 14.3732 12.6822C13.9972 13.0139 13.4304 13.2889 12.4738 13.4764C11.5012 13.6672 10.2176 13.75 8.5 13.75Z"
                      fill="currentColor"
                    />
                  </svg>
                  <Link className="footer-link pe-2" href="/">
                    ایمیل:
                  </Link>
                </span>
                <Link className="footer-link pt-1" href="#">
                  info@braintest.ir
                </Link>
              </li>
            </ul>

            {/* آیکون‌های شبکه‌های اجتماعی */}
            <div className="d-flex gap-3 mt-3">
              <a
  href="https://t.me/+989038995220"
  target="_blank"
  rel="noopener noreferrer"
  className="social-icon"
>
  <i className="fab fa-telegram-plane text-white"></i>
</a>

              <a
                href="https://instagram.com/braintest.ir_official"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
              >
                <i className="fab fa-instagram text-white"></i>
              </a>

              <a
    href="https://www.linkedin.com/company/braintestir"
    target="_blank"
    rel="noopener noreferrer"
    className="social-icon"
  >
    <i className="fab fa-linkedin text-white"></i>
  </a>


              <a
                href="https://wa.me/989038995220"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
              >
                <i className="fab fa-whatsapp text-white"></i>
              </a>
              <a
 target="_blank" referrerPolicy="origin" href="https://trustseal.enamad.ir/?id=569502&amp;Code=1GMBurHHndvhpEkZIzUPUHB61L7pTJwf" 
  className="social-icon"
>
  <img
  src="http://www.p30web.org/wp-content/uploads/2016/12/enamad_icon_text_color_blue_1024-150x150.png"
  referrerPolicy="origin"
  alt="enamad"
  className="enamad-white" 
    style={{
      maxHeight: "28px",
      objectFit: "contain",
    }}
    code="1GMBurHHndvhpEkZIzUPUHB61L7pTJwf"
  />
</a>
    <a
  href="https://www.aparat.com/braintest"
  target="_blank"
  rel="noopener noreferrer"
  className="social-icon"
>
  <img
 src="/images/PngItem_3406893.png"
    alt="Aparat"
    style={{
      maxHeight: "18px",
      objectFit: "contain",
    }}
  />
</a>

            </div>
          </div>
        </div>
      </div>

      {/* Style */}
      <style jsx>{`
        footer {
          padding: 2rem 1rem;
          // font-family: Vazir, sans-serif;
          color: #ccc;
        }

        .footer-header {
          font-size: 1.2rem;
          color: #fff;
        }

        .footer-link {
          color: #ccc;
          text-decoration: none;
          display: inline-block;
          transition: color 0.3s ease;
        }

        .footer-link:hover {
          color: #fff;
          text-decoration: underline;
        }

        .footer-list li {
          margin-bottom: 8px;
        }

        p {
          font-size: 15px;
          word-break: break-word;
        }

        .social-icon {
          width: 36px;
          height: 36px;
          border: 1px solid white;
          border-radius: 50%;
          font-size: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background-color 0.3s ease;
        }

        .social-icon:hover {
          background-color: #555;
        }

        @media (max-width: 767.98px) {
          footer {
            padding: 1.5rem 0.8rem;
          }

          .footer-header {
            font-size: 1rem;
            text-align: center;
          }

          p {
            font-size: 14px;
            text-align: justify;
          }

          .footer-link {
            font-size: 14px;
            text-align: center;
            display: block;
          }

          ul.footer-list li {
            display: flex;
            justify-content: center;
          }

          .social-icon {
            width: 32px;
            height: 32px;
            font-size: 16px;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
