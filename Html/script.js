let currentIndex = 2; // از تصویر وسط شروع می‌کنیم (ایندکس 2)
const items = document.querySelectorAll('.carouse-item');

function moveSlide(direction) {
    // حذف کلاس active از تصویر فعلی
    items[currentIndex].classList.remove('active');
    
    // محاسبه ایندکس بعدی
    currentIndex = (currentIndex + direction + items.length) % items.length;
    
    // اضافه کردن کلاس active به تصویر جدید
    items[currentIndex].classList.add('active');
    
    // اعمال انیمیشن حرکت برای کاروسل
    const carouselItems = document.getElementById('carouseItems');
    carouselItems.style.transform = `translateX(-${currentIndex * 100}%)`;
}

