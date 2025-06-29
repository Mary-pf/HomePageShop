import Link from "next/link";
import HeaderJournal from "../HeaderJournal";


function Header() {

  return (
    <div className="text-center py-2 border-bottom">
      <HeaderJournal />
      
      <div className="bg-light py-2 my-2">
        <h6
          className="display-4 fw-bold py-5 typewriter"
          style={{ fontSize: "40px" }}
        >
 {"\"هوش هیجانی: کلید موفقیت در روابط و زندگی\""}
        </h6>
      </div>
    </div>
  );
}

export default Header;