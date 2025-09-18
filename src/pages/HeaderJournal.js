import dayjs from "dayjs";
import jalaliday from "jalaliday";
import Link from "next/link";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(jalaliday);

function HeaderJournal() {

dayjs.extend(utc);
dayjs.extend(timezone);

const today = dayjs().tz("Asia/Tehran").calendar("jalali").locale("fa").format("D MMMM YYYY");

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

<span style={{fontSize:"14px"}}>📰 وبلاگ‌ها</span>

      </div>
     
  );
}

export default HeaderJournal;
