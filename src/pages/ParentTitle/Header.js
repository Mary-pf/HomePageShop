import { useState, useEffect } from "react";
import dayjs from "dayjs";
import jalaliday from "jalaliday";
import Link from "next/link";

dayjs.extend(jalaliday);

function Header() {
  const today = dayjs().calendar("jalali").locale("fa").format("D MMMM YYYY");
  const fullText = `"سبک‌های فرزندپروری و تأثیر آن بر شخصیت کودک"`;

  const [visibleChars, setVisibleChars] = useState(0);

  useEffect(() => {
    const speed = 90;
    let i = 0;
    const timer = setInterval(() => {
      i++;
      if (i > fullText.length) clearInterval(timer);
      else setVisibleChars(i);
    }, speed);
    return () => clearInterval(timer);
  }, [fullText]);

  return (
    <div className="text-center py-2 border-bottom">
      <div className="d-flex justify-content-between align-items-center px-3">
        <Link
          href="https://www.braintest.ir"
          className="site-link text-decoration-none"
          target="_blank"
          rel="noopener noreferrer"
        >
          www.braintest.ir
        </Link>

        <div>
          <img  loading="lazy" src="/assets/Images/logo (2).png" alt="logo" className="header-logo" />
        </div>

        <span>{today}</span>
      </div>

      <div className="bg-light py-2 my-2 px-3">
        <h6 
className="display-4 fw-bold py-5"
  style={{
    fontSize: "30px",
    whiteSpace: "pre-wrap", // 👈 خط‌شکن همراه با تایپ درست
    overflowWrap: "break-word",
    wordBreak: "break-word",
    direction: "rtl",
    textAlign: "center",
    lineHeight: 1.5,
  }}
        >
          {fullText.slice(0, visibleChars)}
        </h6>
      </div>

      <style jsx>{`
        .header-logo {
          width: 90px;
        }
        .typewriter {
          white-space: normal;
          overflow-wrap: break-word;
          word-break: break-word;
          line-height: 1.3;
          direction: rtl;
          text-align: center;
          font-size: 40px;
        }
        @media (max-width: 576px) {
          .typewriter {
            font-size: 22px !important;
          }
        }
      `}</style>
    </div>
  );
}

export default Header;
