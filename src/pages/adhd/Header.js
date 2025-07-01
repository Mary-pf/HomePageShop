import { useState, useEffect } from "react";
import dayjs from "dayjs";
import jalaliday from "jalaliday";
import Link from "next/link";

dayjs.extend(jalaliday);

function Header() {
  const today = dayjs().calendar("jalali").locale("fa").format("D MMMM YYYY");
  const fullText = `"ADHD؛ راهکارهایی برای آرامش کودک شما"`;
  const [visibleChars, setVisibleChars] = useState(0);

  useEffect(() => {
    const speed = 100; // تایپ هر 100ms
    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      if (i > fullText.length) {
        clearInterval(timer);
      } else {
        setVisibleChars(i);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [fullText]);

  return (
    <div className="text-center py-2 border-bottom">
      {/* هدر بالا */}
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
            style={{ width: "90px" }}
          />
        </div>

        <span>{today}</span>
      </div>

      {/* عنوان تایپ‌شونده */}
      <div className="bg-light py-2 my-2 px-3">
        <h6
          className="display-4 fw-bold py-5"
          style={{
            fontSize: "30px",
            whiteSpace: "normal",
            overflowWrap: "break-word",
            wordBreak: "break-word", // برای اطمینان در بعضی مرورگرها
          }}
        >
          {fullText.slice(0, visibleChars)}
        </h6>
      </div>
    </div>
  );
}

export default Header;
