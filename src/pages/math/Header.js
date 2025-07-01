import { useState, useEffect } from "react";
import Link from "next/link";
import HeaderJournal from "../HeaderJournal";

function Header() {
  const fullText = `"آیا فقط ریاضی‌دان‌ها باهوش‌اند؟ نگاهی به انواع هوش!"`;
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
      <HeaderJournal />

      <div className="bg-light py-2 my-2 px-3">
        <h6
          className="display-4 fw-bold typewriter py-5"
          style={{
            fontSize: "40px",
            whiteSpace: "normal",
            overflowWrap: "break-word",
            wordBreak: "break-word",
            direction: "rtl",
            textAlign: "center",
            lineHeight: 1.3,
          }}
        >
          {fullText.slice(0, visibleChars)}
        </h6>
      </div>
    </div>
  );
}

export default Header;
