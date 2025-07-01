import dayjs from "dayjs";
import jalaliday from "jalaliday";
import Link from "next/link";

dayjs.extend(jalaliday);

function HeaderJournal() {
  const today = dayjs().calendar("jalali").locale("fa").format("D MMMM YYYY");

  return (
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
     
  );
}

export default HeaderJournal;
