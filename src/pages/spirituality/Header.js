import { useState, useEffect } from "react";
import Link from "next/link";
import HeaderJournal from "../HeaderJournal";

function Header() {
  const fullText = `"راز آرامش درون: معنویت و تاثیر شگفت‌انگیز آن بر سلامت روان"`;
  const [visibleChars, setVisibleChars] = useState(0);

  useEffect(() => {
    const speed = 100;
    let i = 0;
    const timer = setInterval(() => {
      i++;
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
      <HeaderJournal />
      <div className="bg-light py-2 my-2 px-3">
        <h6
          className="display-4 fw-bold py-5"
          style={{
            fontSize: "40px",
            whiteSpace: "normal",
            overflowWrap: "break-word",
            wordBreak: "break-word",
            lineHeight: "1.6",
            direction: "rtl",
            textAlign: "center",
          }}
        >
          {fullText.slice(0, visibleChars)}
        </h6>
      </div>
    </div>
  );
}

export default Header;
