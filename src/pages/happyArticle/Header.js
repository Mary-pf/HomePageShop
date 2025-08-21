import { useState, useEffect } from "react";
import dayjs from "dayjs";
import jalaliday from "jalaliday";
import Link from "next/link";

dayjs.extend(jalaliday);

function Header() {
  const today = dayjs().calendar("jalali").locale("fa").format("D MMMM YYYY");
  const fullText = `"شادی، از همین امروز شروع می‌شود"`;
  const [visibleChars, setVisibleChars] = useState(0);

  useEffect(() => {
    const speed = 90; // سرعت تایپ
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
          <img
            loading="lazy"
            src="/assets/Images/logo (2).png"
            alt="logo"
            style={{ width: "90px" }}
          />
        </div>

        <span>{today}</span>
      </div>

      <div className="bg-light py-2 my-2 px-3">
        <h6
          className="fw-bold typewriter py-5"
          style={{
            fontSize: "clamp(20px, 4vw, 32px)",
            whiteSpace: "pre-wrap", // کلید حل مشکل 👈
            overflowWrap: "break-word",
            wordBreak: "break-word",
            direction: "rtl",
            textAlign: "center",
            lineHeight: 1.5,
            maxWidth: "95%",
            margin: "0 auto",
          }}
        >
          {fullText.slice(0, visibleChars)}
        </h6>
      </div>
    </div>
  );
}

export default Header;
