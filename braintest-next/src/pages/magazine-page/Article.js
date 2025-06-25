import { FiPhone } from "react-icons/fi";
import { FaHourglassHalf } from "react-icons/fa";
import NavbarTop from "../../layout/Navbar/NavbarTop";
import Link from "next/link";

function Article() {
  const columns = [
    // ستون 1
    <>
      <p className="fst-italic text-secondary border-start border-3 ps-3 my-3">
        BRAINTEST آینده روانشناسی را رقم می‌زند؛ با تحلیل هوشمند، آزمون‌های دقیق
        و ارائه خدماتی فراتر از انتظار.
      </p>
      <section id="section1" tabIndex={-1}>
        <h6 style={{ fontWeight: "bold" }} className="mb-2">
          - چرا این همکاری فرصت طلایی شماست؟
        </h6>
        <p>
          با BRAINTEST، به جمع روانشناسان پیشرو بپیوندید و از پنل اختصاصی،
          آزمون‌های دقیق و دستیار هوش مصنوعی برای تحلیل سریع کیس‌ها بهره‌مند
          شوید — همه در یک پلتفرم علمی، شخصی‌سازی‌شده و حرفه‌ای.
        </p>
      </section>
    </>,
    // ستون 2
    <section id="section1" tabIndex={-1}>
      <h6 style={{ fontWeight: "bold" }} className="mb-2">
        - عضویت در شبکه پیشرو روانشناسان ایران
      </h6>
      <p>
        با ورود به پلتفرم BRAINTEST، به جمع متخصصان برتر بپیوندید و از پنل
        اختصاصی با امکانات نوین و فناوری پیشرفته بهره‌مند شوید.
      </p>

      <h6 style={{ fontWeight: "bold" }} className="my-2">
        - دسترسی به آزمون‌های معتبر و اقتصادی
      </h6>
      <p>
        آزمون‌های روانشناسی علمی و دقیق با تفاسیر تخصصی، تنها با هزینه‌ای
        استثنایی (۹ تا ۱۵ هزار تومان) — کاهش هزینه، افزایش سود.
      </p>
    </section>,
    // ستون 3
    <section id="section2" tabIndex={-1}>
      <h6 style={{ fontWeight: "bold" }} className="mb-2">
        - همکاری ویژه و استثنایی با BRAINTEST!
      </h6>
      <p className="border-end border-3 pe-4">
        به دنبال جهش در حرفه‌تان هستید؟ این همکاری، سکوی پرتاب شماست!
      </p>
      <p className="border-end border-3 pe-4">
        برای اطلاعات و آشنایی با شرایط، همین حالا تماس بگیرید:
        <br />
        <FiPhone style={{ verticalAlign: "middle", marginRight: "5px" }} />
        ۰۲۱-۹۱۰۱۲۸۱۶
      </p>
      <p className="border-end border-3 pe-4">
        <FaHourglassHalf
          style={{ verticalAlign: "middle", marginRight: "5px" }}
        />
        فرصت‌ها منتظر نمی‌مانند… آینده حرفه‌ای شما از همین امروز شروع می‌شود!
      </p>
    </section>,
  ];

  return (
    <>
      {/* <NavbarTop /> */}

      <div className="container py-3">
        <h5 className="fw-bold mb-4">
          همکاری BRAINTEST با روانشناسان و کلینیک‌های برتر
        </h5>
        <div className="row pt-3">
          {columns.map((content, i) => (
            <div className="col-md-4" key={i}>
              {content}
            </div>
          ))}
        </div>
        <div className="d-flex justify-content-between align-items-center px-3 text-center mt-3">
          <p>تاریخ انتشار : ... </p>
            <Link
              href="https://www.braintest.ir"
              className="site-link text-decoration-none"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.braintest.ir
            </Link>
          </div>
      </div>
    </>
  );
}

export default Article;