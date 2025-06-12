import dayjs from "dayjs";
import jalaliday from "jalaliday";

dayjs.extend(jalaliday);

function Header() {
  const today = dayjs().calendar("jalali").locale("fa").format("D MMMM YYYY");

  return (
    <div className="text-center py-2 border-bottom">
      <div className="d-flex justify-content-between align-items-center px-3">
        <a
          href="https://www.braintest.ir"
          className="site-link  text-decoration-none"
          target="_blank"
          rel="noopener noreferrer"
        >
          www.braintest.ir
        </a>

        <div>
          <img
            src="/assets/Images/logo (2).png"
            alt="logo"
            style={{ width: "90px" }}
          />
        </div>

        <span>{today}</span>
      </div>
      <div className="d-flex justify-content-between px-3">
        <a
          href="https://www.braintest.ir"
          className="site-link text-decoration-none"
          target="_blank"
          rel="noopener noreferrer"
        >
          www.braintest.ir
        </a>

        <span>{today}</span>
      </div>
      <div className="bg-light py-2 my-2">
        <h6
          className="display-4 fw-bold typewriter py-5"
          style={{ fontSize: "30px" }}
        >
          "افسردگی؛ خاموش اما قدرتمند | علائم و درمان‌های کاربردی"
        </h6>
      </div>
    </div>
  );
}

export default Header;
