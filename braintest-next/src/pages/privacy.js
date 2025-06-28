import Head from "next/head";
import { HiShieldCheck } from "react-icons/hi";
import { MdOutlinePushPin } from "react-icons/md";
import { FiCreditCard, FiSettings, FiAlertTriangle } from "react-icons/fi";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Privacy() {
  return (
    <>
      <Head>
        <title>سیاست حریم خصوصی</title>
        <meta name="description" content="قوانین و سیاست‌های مربوط به حفظ حریم شخصی کاربران سایت شما" />
      </Head>

      <div className="bg-light py-5" dir="rtl">
        <div className="container">
          <div className="text-center mb-5">
            <h1 className="fw-bold">سیاست حفظ حریم خصوصی</h1>
          </div>

          <section className="mb-4 p-4 rounded shadow-sm bg-white border-end border-5 border-primary">
  <div className="d-flex align-items-center mb-3 gap-2">
    <HiShieldCheck className="text-primary" size={24} />
    <h4 className="fw-bold text-primary m-0">سیاست حفظ حریم خصوصی – مجموعه تست مغز</h4>
  </div>
  <p className="mt-2 text-secondary">
  در مجموعه تست مغز، احترام به حریم خصوصی کاربران برای ما یک اصل مهم است. تلاش کرده‌ایم این سیاست را به شکلی روشن و خلاصه بیان کنیم تا با اطمینان خاطر از خدمات ما استفاده کنید.
  </p>
</section>


<section className="mb-4 p-4 rounded shadow-sm bg-white border-end border-5 border-success">
  <div className="d-flex align-items-center mb-3 gap-2">
    <MdOutlinePushPin size={22} className="text-success" />
    <h4 className="fw-bold text-success m-0"> اطلاعاتی که جمع‌آوری می‌کنیم</h4>
  </div>

  <p className="text-secondary">
    برای استفاده از خدمات سایت، ایجاد حساب کاربری، ثبت سفارش یا استفاده از برخی امکانات، ممکن است اطلاعات زیر از شما درخواست شود:
  </p>

  <ul className="text-secondary">
    <li>نام و نام خانوادگی</li>
    <li>شماره تماس</li>
    <li>کد ملی</li>
    <li>آدرس</li>
    <li>اطلاعات مربوط به پرداخت‌ها و تراکنش‌ها</li>
  </ul>

  <p className="text-secondary mt-3">
    شماره تماس‌هایی که در پروفایل خود ثبت می‌کنید، به‌عنوان راه ارتباطی رسمی با شما در نظر گرفته می‌شوند و کلیه اطلاع‌رسانی‌ها از همین طریق انجام خواهد شد.
  </p>
</section>



<section className="mb-4 p-4 rounded shadow-sm bg-white border-end border-5 border-warning">
  <div className="d-flex align-items-center mb-3 gap-2">
    <FiCreditCard size={24} className="text-warning" />
    <h4 className="fw-bold text-warning m-0">پرداخت‌ها و تراکنش‌های مالی</h4>
  </div>

  <ul className="text-secondary ps-3" style={{ listStyleType: "disc" }}>
    <li>
      هنگام پرداخت یا افزایش اعتبار، تنها اطلاعاتی مانند شماره تراکنش و کد پیگیری در سامانه ذخیره می‌شود.
    </li>
    <li>
      کلیه پرداخت‌ها از طریق درگاه‌های بانکی رسمی انجام می‌گیرد.
    </li>
    <li>
      <strong>مجموعه تست مغز</strong> به اطلاعات کارت بانکی شما دسترسی ندارد و فرآیند پرداخت کاملاً از طریق سامانه‌های بانکی انجام می‌شود.
    </li>
  </ul>
</section>


<section className="mb-4 p-4 rounded shadow-sm bg-white border-end border-5 border-info">
  <div className="d-flex align-items-center mb-3 gap-2">
    <FiSettings size={24} className="text-info" />
    <h4 className="fw-bold text-info m-0">کوکی‌ها و اطلاعات فنی</h4>
  </div>
  <p className="mt-2 text-secondary">
    برای بهبود عملکرد سایت و تجربه کاربری، همانند بسیاری از وب‌سایت‌ها، از کوکی‌ها و IP کاربران استفاده می‌شود.
  </p>
  <ul className="text-secondary ps-3" style={{ listStyleType: "disc" }}>
    <li>این اطلاعات صرفاً جهت تحلیل فنی و ارتقاء کیفیت خدمات مورد استفاده قرار می‌گیرد.</li>
    <li>مجموعه با بهره‌گیری از پروتکل‌ها و زیرساخت‌های امن، از اطلاعات کاربران در برابر دسترسی‌های غیرمجاز محافظت می‌کند.</li>
  </ul>
  <p className="mt-3 text-secondary fw-semibold d-flex align-items-center gap-2">
  <FiAlertTriangle className="" size={20} />
  در صورت سوءاستفاده، مسئولیت متوجه فرد متخلف خواهد بود و مجموعه تست مغز حق پیگیری قانونی را برای خود محفوظ می‌داند.
</p>
</section>


          <section className="mb-4 p-4 rounded shadow-sm bg-white border-end border-5 border-danger">
            <h4 className="fw-bold text-danger">ارسال پیام‌های اطلاع‌رسانی</h4>
            <p className="mt-2 text-secondary">
              اگر درباره سیاست‌های حریم خصوصی ما سوالی دارید، لطفاً از طریق فرم تماس با ما در ارتباط باشید.
            </p>
          </section>

          <section className="mb-4 p-4 rounded shadow-sm bg-white border-end border-5 border-info">
            <h4 className="fw-bold text-info">ویرایش اطلاعات حساب کاربری</h4>
            <p className="mt-2 text-secondary">
            شما در هر زمان می‌توانید اطلاعات شخصی خود را از طریق پشتیبانی آنلاین سایت ویرایش یا به‌روزرسانی کنید.
این اطلاعات شامل تمامی مواردی است که هنگام ثبت‌نام یا استفاده از خدمات وارد کرده‌اید.

            </p>
          </section>
          <section className="mb-4 p-4 rounded shadow-sm bg-white border-end border-5 border-info">
            <h4 className="fw-bold text-info">دسترسی کارکنان به اطلاعات</h4>
            <p className="mt-2 text-secondary">
            •	دسترسی کارکنان به اطلاعات کاربران بر اساس سطح دسترسی مشخص و متناسب با وظایف آنان تعریف شده است.
•	فقط افرادی که مسئولیت مشخصی دارند به بخشی از اطلاعات کاربران دسترسی خواهند داشت.

            </p>
          </section>

          <section className="mb-4 p-4 rounded shadow-sm bg-white border-end border-5 border-info">
            <h4 className="fw-bold text-info">مسئولیت کاربران در حفظ امنیت</h4>
            <p className="mt-2 text-secondary">
            •	حفظ و نگهداری نام کاربری و رمز عبور بر عهده کاربران است.
•	کاربران نباید اطلاعات ورود خود را در اختیار دیگران قرار دهند.
•	در صورتی که شماره همراه خود را به فرد دیگری واگذار کرده‌اید، لازم است آن را در پروفایل خود به‌روزرسانی کنید.
📌 مسئولیت هرگونه خسارت ناشی از عدم رعایت این موارد بر عهده کاربر خواهد بود و مجموعه تست مغز مسئولیتی در این زمینه نخواهد داشت.

            </p>
          </section>

          <section className="mb-4 p-4 rounded shadow-sm bg-white border-end border-5 border-info">
            <h4 className="fw-bold text-info">محرمانگی و ارائه اطلاعات به مراجع قانونی</h4>
            <p className="mt-2 text-secondary">
            •	اطلاعات کاربران تحت هیچ شرایطی بدون رضایت آن‌ها به اشخاص یا سازمان‌های ثالث ارائه نخواهد شد.
•	تنها در صورت وجود حکم رسمی از مراجع قضایی یا الزام قانونی، این اطلاعات در اختیار مراجع ذی‌صلاح قرار می‌گیرد.
•	در این موارد، مسئولیتی بابت جبران خسارت متوجه مجموعه نخواهد بود.

            </p>
          </section>

          <section className="mb-4 p-4 rounded shadow-sm bg-white border-end border-5 border-info">
            <h4 className="fw-bold text-info">هدف ما چیست؟</h4>
            <p className="mt-2 text-secondary">
            هدف ما در تست مغز این است که محیطی امن، ساده و قابل اعتماد برای کاربران فراهم کنیم. تمام تلاش مجموعه در راستای حفظ حریم خصوصی، امنیت اطلاعات و ارائه‌ی تجربه‌ای حرفه‌ای و مطمئن برای شماست
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
