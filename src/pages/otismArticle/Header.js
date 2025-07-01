import { useState, useEffect } from "react";
import dayjs from "dayjs";
import jalaliday from "jalaliday";
import Link from "next/link";

dayjs.extend(jalaliday);

function Header() {
  const today = dayjs().calendar("jalali").locale("fa").format("D MMMM YYYY");
  const fullText = `"اوتیسم، نه یک بیماری؛ بلکه نگاهی دیگر به جهان!"`;
  const [visibleChars, setVisibleChars] = useState(0);

  useEffect(() => {
    const speed = 80;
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
          <img  loading="lazy"
            src="/assets/Images/logo (2).png"
            alt="logo"
            className="header-logo"
          />
        </div>

        <span>{today}</span>
      </div>

      <div className="bg-light py-2 my-2 px-3">
        <h6 className="display-4 fw-bold typewriter py-5">
          {fullText.slice(0, visibleChars)}
        </h6>
      </div>

      <style jsx>{`
        .header-logo {
          width: 90px;
        }
        @media (max-width: 576px) {
          .typewriter {
            font-size: 22px !important;
            white-space: normal !important;
            overflow-wrap: break-word !important;
            word-break: break-word !important;
            line-height: 1.3 !important;
          }
        }
      `}</style>
    </div>
  );
}

export default Header;
