import Link from "next/link";
import HeaderJournal from "../HeaderJournal";


function Header() {

  return (
    <div className="text-center py-2 border-bottom">
      <HeaderJournal />
      
      <div className="bg-light py-2 my-2">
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
 {"\"مواجهه با اضطراب ازدواج، راهی برای آرامش ذهنی\""}
        </h6>
      </div>
    </div>
  );
}

export default Header;