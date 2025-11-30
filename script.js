// السلايدر
const slides = document.querySelectorAll('.carousel img'); // جلب جميع الصور داخل العنصر الذي يحتوي على كلاس carousel
let current = 0; // متغير لحفظ رقم الشريحة الحالية (البداية من 0)

// زر السهم "التالي"
document.getElementById('next')?.addEventListener('click', () => { // إذا وُجد زر next أضف له حدث عند الضغط
    slides[current].classList.remove('active'); // إزالة كلاس active من الشريحة الحالية
    current = (current + 1) % slides.length; // الانتقال للشريحة التالية مع الدوران عند آخر شريحة
    slides[current].classList.add('active'); // إضافة كلاس active للشريحة الجديدة
});

// زر السهم "السابق"
document.getElementById('prev')?.addEventListener('click', () => { // إذا وُجد زر prev أضف له حدث عند الضغط
    slides[current].classList.remove('active'); // إزالة كلاس active من الشريحة الحالية
    current = (current - 1 + slides.length) % slides.length; // الانتقال للشريحة السابقة مع الدوران عند أول شريحة
    slides[current].classList.add('active'); // إضافة كلاس active للشريحة الجديدة
});

setInterval(() => { // تكرار تنفيذ هذا الكود كل فترة زمنية محددة
    if (slides.length > 0) { // التأكد أن هناك شرائح أصلًا
        slides[current].classList.remove('active'); // إزالة كلاس active من الشريحة الحالية
        current = (current + 1) % slides.length; // الانتقال للشريحة التالية تلقائيًا
        slides[current].classList.add('active'); // تفعيل الشريحة الجديدة
    }
}, 5000); // التبديل كل 5000 مللي ثانية = 5 ثواني

// القائمة المنسدلة للغة
const langBtn = document.getElementById('langBtn'); // جلب زر اختيار اللغة من الهيدر
const langMenu = document.getElementById('langMenu'); // جلب قائمة اللغات المنسدلة
langBtn?.addEventListener('click', () => { // إذا موجود زر اللغة، أضف له حدث الضغط
    langMenu.classList.toggle('show'); // إظهار/إخفاء قائمة اللغات بالتبديل على كلاس show
});

// اختر كل القوائم المنسدلة
const dropdowns = document.querySelectorAll('.dropdown-dest'); // جلب كل عناصر القائمة المنسدلة الخاصة بالوجهات

dropdowns.forEach(dropdown => { // المرور على كل قائمة منسدلة
  const button = dropdown.querySelector('a'); // الزر الرئيسي الذي يفتح القائمة المنسدلة (الرابط)
  const menu = dropdown.querySelector('.dropdown-menu'); // القائمة الفرعية التي تحتوي على الروابط الداخلية

  button.addEventListener('click', function(e) { // عند الضغط على الزر الرئيسي
    e.preventDefault(); // منع السلوك الافتراضي للرابط (عدم الانتقال/تحديث الصفحة)
    menu.classList.toggle('show'); // إظهار أو إخفاء القائمة الفرعية بالتبديل على كلاس show
  });
});


// إخفاء القوائم عند الضغط خارجها
window.addEventListener('click', (e) => { // إضافة مستمع للضغط على أي مكان في نافذة المتصفح
    // إخفاء قائمة اللغة
    if (!e.target.matches('#langBtn')) langMenu?.classList.remove('show'); // إذا الضغط ليس على زر اللغة، أخفِ قائمة اللغة

    // إخفاء جميع القوائم المنسدلة
    dropdowns.forEach(dropdown => { // المرور على كل قائمة منسدلة للوجهات
        const menu = dropdown.querySelector('.dropdown-menu'); // القائمة الفرعية
        const button = dropdown.querySelector('a'); // الزر الرئيسي (غير مستخدم هنا لكن موجود للوضوح)
        if (!dropdown.contains(e.target)) { // إذا العنصر الذي تم الضغط عليه ليس داخل هذه القائمة
            menu.classList.remove('show'); // إزالة كلاس show لإخفاء القائمة
        }
    });
});



function toggleText(btn) { // دالة التبديل بين إظهار/إخفاء النص الإضافي "اقرأ المزيد"
    const paragraph = btn.previousElementSibling; // جلب الفقرة التي تسبق الزر مباشرة
    const moreText = paragraph.querySelector(".more"); // جزء النص المخفي داخل span بكلاس more
    const dots = paragraph.querySelector(".dots"); // النقاط الثلاثة ... داخل span بكلاس dots

    if (moreText.style.display === "none" || !paragraph.classList.contains("show")) { // إذا كان النص المخفي غير ظاهر أو الفقرة ليس عليها كلاس show
        moreText.style.display = "inline"; // إظهار النص الإضافي
        dots.style.display = "none"; // إخفاء النقاط الثلاثة
        btn.textContent = "إخفاء"; // تغيير نص الزر إلى "إخفاء"
        paragraph.classList.add("show"); // إضافة كلاس show للدلالة أنه في حالة عرض
    } else {
        moreText.style.display = "none"; // إخفاء النص الإضافي
        dots.style.display = "inline"; // إظهار النقاط الثلاثة من جديد
        btn.textContent = "اقرأ المزيد"; // إعادة نص الزر إلى "اقرأ المزيد"
        paragraph.classList.remove("show"); // إزالة كلاس show من الفقرة
    }

}

// ===== سلايدر جميع القوائم على شكل كروت =====
document.querySelectorAll(".slider-wrapper").forEach((slider) => { // البحث عن كل سلايدر عام يحتوي على كلاس slider-wrapper
    const track = slider.querySelector(".cards-track"); // المسار الذي تتحرك داخله الكروت
    const btnLeft = slider.querySelector(".slide-btn.left"); // زر تحريك السلايدر إلى اليسار (حسب التصميم)
    const btnRight = slider.querySelector(".slide-btn.right"); // زر تحريك السلايدر إلى اليمين (حسب التصميم)


    if (btnLeft) { // إذا كان زر اليسار موجود
        btnLeft.addEventListener("click", () => { // عند الضغط على زر اليسار
            track.scrollBy({ left: 300, behavior: "smooth" }); // تحريك المسار 300 بكسل أفقيًا مع سكرول ناعم
        });
    }

    if (btnRight) { // إذا كان زر اليمين موجود
        btnRight.addEventListener("click", () => { // عند الضغط على زر اليمين
            track.scrollBy({ left: -300, behavior: "smooth" }); // تحريك المسار عكس الاتجاه 300 بكسل مع سكرول ناعم
        });
    }

});




// هذا السكربت يعمل على أي صفحة تحتوي على class map-card و div id="map"
document.addEventListener("DOMContentLoaded", function () { // تنفيذ الكود بعد تحميل محتوى الصفحة بالكامل

    const mapElement = document.getElementById("map"); // جلب عنصر الخريطة الرئيسي الذي يحمل id="map"
    if (!mapElement) return; // إذا لم توجد خريطة في الصفحة، لا تكمل الكود

    const cards = document.querySelectorAll(".map-card"); // جلب جميع الكروت التي تمثل أماكن على الخريطة
    if (cards.length === 0) return; // إذا لا يوجد أي كرت، لا تكمل الكود

    // إحداثيات أول كرت (fallback)
    const fallbackLat = parseFloat(cards[0].dataset.lat); // قراءة خط العرض من data-lat لأول كرت كموقع افتراضي
    const fallbackLng = parseFloat(cards[0].dataset.lng); // قراءة خط الطول من data-lng لأول كرت كموقع افتراضي
    const fallbackZoom = parseInt(cards[0].dataset.zoom) || 9; // قراءة مستوى الزوم من data-zoom أو 9 إذا غير موجود

    // إحداثيات من الـ HTML إذا موجودة
    const firstLat = parseFloat(mapElement.dataset.firstLat) || fallbackLat; // استخدام بيانات مخصصة من الخريطة إذا موجودة، وإلا استخدم fallback
    const firstLng = parseFloat(mapElement.dataset.firstLng) || fallbackLng; // نفس الشيء لخط الطول
    const firstZoom = parseInt(mapElement.dataset.firstZoom) || fallbackZoom; // نفس الشيء لمستوى الزوم

    // إنشاء الخريطة
    var map = L.map("map").setView([firstLat, firstLng], firstZoom); // إنشاء خريطة Leaflet داخل العنصر map وتعيين المركز والزوم الأولي



    // إضافة Tile Layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { // استخدام خريطة OpenStreetMap كطبقة أساسية
        attribution: '&copy; OpenStreetMap contributors' // نص الحقوق الذي يظهر أسفل الخريطة
    }).addTo(map); // إضافة الطبقة إلى الخريطة

    // إضافة الماركز وربطها بالكروت
    const markers = []; // مصفوفة لحفظ جميع الـ markers في الخريطة

    cards.forEach(card => { // المرور على كل كرت يمثل موقعًا
        const lat = parseFloat(card.dataset.lat); // قراءة خط العرض للموقع من بيانات الكرت
        const lng = parseFloat(card.dataset.lng); // قراءة خط الطول للموقع من بيانات الكرت
        const name = card.dataset.name; // قراءة اسم المكان من بيانات الكرت
        const imgSrc = card.querySelector('img').getAttribute('src');  // أخذ مسار الصورة داخل الكرت لاستخدامه كأيقونة
        const zoom = parseInt(card.dataset.zoom) || 13; // قراءة مستوى الزوم الخاص بالمكان أو استخدام 13 كافتراضي

        // إنشاء أيقونة مخصصة لكل Marker
        const customIcon = L.icon({ // إنشاء أيقونة مخصصة للماركر
            iconUrl: imgSrc, // استخدام صورة الكرت كأيقونة للماركر
            iconSize: [50, 50], // حجم الأيقونة (عرض × ارتفاع)
            iconAnchor: [25, 25], // نقطة الارتكاز داخل الأيقونة (منتصفها)
            popupAnchor: [0, -25], // موضع ظهور البوب أب بالنسبة للأيقونة
            className: "custom-marker" // كلاس CSS مخصص لتعديل شكل الأيقونة
        });

        // إنشاء Marker
        const marker = L.marker([lat, lng], { icon: customIcon }).addTo(map) // إنشاء ماركر بالموقع المحدد وبالأيقونة المخصصة وإضافته للخريطة
            .bindPopup(name); // ربط بوب أب باسم المكان عند الضغط/المرور

        markers.push(marker); // إضافة الماركر إلى المصفوفة للحفظ لاحقًا

       // تفاعل الكرت → الخريطة
card.addEventListener("mouseenter", () => { // عند تمرير الماوس فوق الكرت
    map.flyTo([lat, lng], zoom, { animate: true, duration: 1.5 }); // تحريك الخريطة إلى موقع الكرت مع زوم مناسب وحركة ناعمة
    marker.openPopup(); // فتح البوب أب الخاص بالماركر
    card.style.transform = "scale(1.05)"; // تكبير بسيط للكرت عند المرور عليه
    card.style.boxShadow = "0 10px 25px rgba(0,0,0,0.2)"; // إضافة ظل للكرت لإبرازه
});

card.addEventListener("mouseleave", () => { // عند خروج الماوس من الكرت
    marker.closePopup(); // إغلاق البوب أب
    card.style.transform = "scale(1)"; // إعادة حجم الكرت للوضع الطبيعي
    card.style.boxShadow = "none"; // إزالة الظل

    // يرجع للزوم الأول بعد التمرير فقط
    map.flyTo([firstLat, firstLng], firstZoom, { animate: true, duration: 1.5 }); // إعادة الخريطة لموقعها الأصلي وزومها الأصلي
});

// الضغط فقط يروح للموقع — بدون أي تثبيت للزوم
card.addEventListener("click", () => { // عند الضغط على الكرت
    map.flyTo([lat, lng], zoom, { animate: true, duration: 1.5 }); // تحريك الخريطة لموقع هذا المكان
    marker.openPopup(); // فتح البوب أب للمكان
});


        // تفاعل الماركر → الكرت
        marker.on('mouseover', () => { // عند تمرير الماوس فوق الماركر
            card.style.transform = "scale(1.05)"; // تكبير الكرت المرتبط بهذا الماركر
            card.style.boxShadow = "0 10px 25px rgba(0,0,0,0.2)"; // إضافة ظل للكرت لإبرازه
        });

        marker.on('mouseout', () => { // عند خروج الماوس من فوق الماركر
            card.style.transform = "scale(1)"; // إعادة حجم الكرت للوضع الطبيعي
            card.style.boxShadow = "none"; // إزالة الظل
        });

        marker.on('click', () => { // عند الضغط على الماركر
            map.flyTo([lat, lng], zoom, { animate: true, duration: 1.2 }); // تحريك الخريطة نحو هذا المكان مع زوم معين
            marker.openPopup(); // فتح البوب أب

            // إعادة باقي الكروت لطبيعتها
            cards.forEach(c => { // المرور على كل الكروت
                c.style.transform = "scale(1)"; // إعادة الحجم الطبيعي
                c.style.boxShadow = "none"; // إزالة الظلال
            });

            card.scrollIntoView({ behavior: "smooth", block: "center" }); // تمرير الصفحة بحيث يظهر الكرت في المنتصف بسلاسة
            card.style.transform = "scale(1.05)"; // تكبير الكرت المختار
            card.style.boxShadow = "0 10px 25px rgba(0,0,0,0.25)"; // إضافة ظل أقوى لتمييز الكرت
        });
    });
});




// شغّل الكود فقط إذا الصفحة تحتوي على عناصر مواقيت الصلاة
if (document.getElementById("prayer-times")) { // التأكد من وجود عنصر مواقيت الصلاة في الصفحة قبل تشغيل هذا الجزء

    navigator.geolocation.getCurrentPosition(success, error); // طلب إحداثيات الموقع من المتصفح واستدعاء success أو error

    function success(position) { // دالة تُستدعى عند نجاح الحصول على الموقع
        const lat = position.coords.latitude; // الحصول على خط العرض من كائن الموقع
        const lng = position.coords.longitude; // الحصول على خط الطول من كائن الموقع

        // جلب مواقيت الصلاة
        fetch(`https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lng}&method=2`) // طلب بيانات مواقيت الصلاة من API لموقع AlAdhan
            .then(res => res.json()) // تحويل الاستجابة إلى JSON
            .then(data => { // التعامل مع البيانات بعد جلبها
                const t = data.data.timings; // استخراج كائن المواقيت من البيانات
                const container = document.getElementById("prayer-times"); // جلب العنصر الذي سيعرض مواقيت الصلاة
                container.innerHTML = ` // تعبئة العنصر بالنصوص الخاصة بالمواقيت
                    <p><strong>الفجر:</strong> ${t.Fajr}</p>
                    <p><strong>الظهر:</strong> ${t.Dhuhr}</p>
                    <p><strong>العصر:</strong> ${t.Asr}</p>
                    <p><strong>المغرب:</strong> ${t.Maghrib}</p>
                    <p><strong>العشاء:</strong> ${t.Isha}</p>
                `;
            });

        // جلب اتجاه القبلة
        fetch(`https://api.aladhan.com/v1/qibla/${lat}/${lng}`) // طلب بيانات اتجاه القبلة من API آخر في نفس الخدمة
            .then(res => res.json()) // تحويل الاستجابة إلى JSON
            .then(data => { // التعامل مع البيانات
                const direction = data.data.direction.toFixed(2); // استخراج اتجاه القبلة والتقريب لرقمين بعد الفاصلة
                const directionEl = document.getElementById("qibla-direction"); // العنصر الذي سيعرض رقم الاتجاه
                const arrowEl = document.querySelector(".qibla-arrow"); // عنصر السهم الذي سيتم تدويره

                directionEl.innerHTML = `اتجاه القبلة: ${direction}°`; // كتابة نص اتجاه القبلة في الصفحة
                arrowEl.style.transform = `rotate(${direction}deg)`; // تدوير السهم بدرجة اتجاه القبلة
            });
    }

    function error() { // دالة تُستدعى إذا فشل الحصول على الموقع من المستخدم
        alert("الرجاء السماح بالوصول إلى موقعك للحصول على مواقيت الصلاة واتجاه القبلة."); // إظهار تنبيه للمستخدم يطلب السماح بالموقع
    }

}
  
/* ============================
   نظام المفضلة + نسخ الكروت كاملة + حفظ دائم
   ============================ */

// جلب المفضلة من LocalStorage أو إنشاء مصفوفة فارغة إذا لم تكن موجودة
let favorites = JSON.parse(localStorage.getItem("favorites")) || []; // قراءة قائمة المفضلة من التخزين المحلي وتحويلها لمصفوفة أو إنشاء مصفوفة فارغة

// دالة التعامل مع الضغط على القلب داخل الكرت
function toggleFavorite(el, event) { // دالة تُستخدم عند الضغط على أيقونة القلب
    event.stopPropagation(); // منع انتشار الحدث للأب (حتى لا يتم تفعيل كليك الكرت نفسه)
    event.preventDefault();  // إيقاف السلوك الافتراضي (مهم إذا القلب داخل رابط <a>)

    // نمسك الكرت نفسه فقط
    let card = el.closest(".card"); // إيجاد أقرب عنصر يحمل كلاس card (الكرت الذي يحتوي القلب)
    if (!card) return; // إذا لم يتم العثور على كرت، أخرج من الدالة

    let cardId = card.getAttribute("data-id"); // قراءة معرف الكرت من data-id
    let cardHTML = card.outerHTML; // حفظ الكرت كاملًا كـ HTML نصي

    // نشوف إذا الكرت موجود مسبقاً في المفضلة
    let exists = favorites.some(f => f.id === cardId); // التحقق هل هذا الكرت موجود بالفعل في المفضلة أم لا

    if (exists) { 
        // إذا موجود مسبقاً، نحذفه
        favorites = favorites.filter(f => f.id !== cardId); // إزالة الكرت من المصفوفة باستخدام الفلتر
        el.classList.remove("active"); // إزالة كلاس active من القلب حتى يظهر غير مفعّل
    } else {
        // إذا غير موجود، نضيفه
        favorites.push({ // إضافة عنصر جديد إلى المفضلة
            id: cardId, // حفظ معرف الكرت
            html: cardHTML // حفظ نسخة كاملة من HTML الكرت
        });
        el.classList.add("active"); // جعل القلب مفعّل بإضافة كلاس active
    }

    // حفظ المفضلة
    localStorage.setItem("favorites", JSON.stringify(favorites)); // تخزين قائمة المفضلة المحدثة في LocalStorage

    // لو نحن في صفحة المفضلة، نعيد رسمها
    if (document.getElementById("favContainer")) renderFavorites(); // إذا كنا في صفحة تحتوي على عنصر favContainer، نعيد عرض الكروت
}


// تفعيل القلوب عند تحميل الصفحة (إذا الكرت موجود بالمفضلة سابقاً)
function activateSavedHearts() { // دالة لتفعيل حالة القلوب عند فتح الصفحة
    const cards = document.querySelectorAll(".card"); // الحصول على كل الكروت في الصفحة

    cards.forEach(card => { // المرور على جميع الكروت
        let cardId = card.getAttribute("data-id"); // الحصول على معرف الكرت
        let heart = card.querySelector(".heart-icon"); // البحث عن عنصر القلب داخل الكرت
        if (!heart) return; // إذا لا يوجد قلب في هذا الكرت، نتجاهله

        // إذا الكرت موجود بالمفضلة مسبقاً → نجعل القلب مفعل
        let exists = favorites.some(f => f.id === cardId); // التحقق إذا كان الكرت ضمن المفضلة
        if (exists) heart.classList.add("active"); // إذا موجود، أضف كلاس active للقلب
    });
}

// عرض الكروت في صفحة المفضلة
function renderFavorites() { // دالة لعرض عناصر المفضلة داخل صفحة خاصة
    const container = document.getElementById("favContainer"); // العنصر الذي سيحتوي على جميع الكروت المفضلة
    if (!container) return; // إذا لم يكن العنصر موجودًا، نخرج من الدالة

    // إذا المفضلة فارغة → نعرض رسالة
    if (!favorites || favorites.length === 0) { // إذا لا يوجد أي عنصر في المصفوفة
        container.innerHTML = `<p style="text-align:center;">لا توجد عناصر في المفضلة.</p>`; // كتابة رسالة تفيد بعدم وجود عناصر
        return; // إنهاء الدالة
    }

    container.innerHTML = ""; // تفريغ الحاوية قبل إضافة الكروت من جديد

    favorites.forEach(item => { // المرور على جميع العناصر المخزنة في المفضلة
        let div = document.createElement("div"); // إنشاء div جديد ليحتوي على الكرت
        div.innerHTML = item.html; // إدخال HTML الكرت الكامل داخل هذا الـ div
        container.appendChild(div); // إضافة الكرت إلى الحاوية في الصفحة
    });
}

// عند تحميل الصفحة
document.addEventListener("DOMContentLoaded", () => { // تنفيذ هذه الدوال عند تحميل الصفحة
    activateSavedHearts(); // تفعيل حالة القلوب للكروت الموجودة في المفضلة
    renderFavorites();     // عرض الكروت إذا كنا في صفحة favorites.html
});



// جعل الكرت بالكامل يفتح الرابط الموجود في data-link
document.addEventListener('click', function (e) { // إضافة حدث عام عند الضغط في أي مكان بالصفحة
    // نبحث عن أقرب كرت تم الضغط داخله
    const card = e.target.closest('.card[data-link]'); // إيجاد أقرب عنصر كرت يحتوي على data-link من العنصر المضغوط عليه
    if (!card) return; // إذا لم يتم الضغط داخل كرت، نخرج من الدالة

    // إذا الضغط كان على القلب أو على زر (اعرف المزيد / احجز الآن) لا نفتح من الكرت
    if (e.target.closest('.heart-icon') || e.target.closest('.btn')) { // إذا الضغط على القلب أو على زر
        return; // لا نقوم بفتح الرابط من الكرت
    }

    const url = card.dataset.link; // قراءة الرابط المخزن في data-link
    if (url) { // إذا كان هناك رابط فعلاً
        window.location.href = url;        // الانتقال إلى الرابط في نفس الصفحة
        // أو لو تبي تبويب جديد:
        // window.open(url, '_blank');
    }
});







// ==================================================================
// مخطط الرحلات + صفحة "خطة رحلتي" (بدون أي رسائل منبثقة)
// ==================================================================

document.addEventListener("DOMContentLoaded", function () { // التأكد من تنفيذ الكود بعد تحميل DOM بالكامل

  // مفتاح التخزين الموحد
  const STORAGE_KEY = "myTripPlanCards"; // اسم المفتاح المستخدم في LocalStorage لتخزين مسارات الرحلات

  // دوال مساعدة للتعامل مع التخزين
  function getStoredCards() { // دالة للحصول على الكروت المخزنة في LocalStorage
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; // قراءة البيانات من التخزين وتحويلها لمصفوفة أو مصفوفة فارغة

      // نرجّع فقط العناصر اللي هي نصوص HTML (ونتجاهل أي بيانات قديمة خربانة)
      const cleaned = raw.filter(item => typeof item === "string" && item.trim() !== ""); // فلترة أي قيم غير نصية أو فارغة

      // لو صار فيه فرق نرجع نخزّنها نظيفة
      if (cleaned.length !== raw.length) { // إذا تم حذف عناصر تالفة
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cleaned)); // إعادة تخزين النسخة النظيفة فقط
      }

      return cleaned; // إعادة المصفوفة بعد تنظيفها
    } catch (e) {
      return []; // في حالة حدوث خطأ في JSON نعيد مصفوفة فارغة
    }
  }

  function setStoredCards(arr) { // دالة لحفظ مصفوفة الكروت في LocalStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(arr)); // تحويل المصفوفة إلى JSON وتخزينها
  }

  // ================================================================
  // 1) صفحة "مخطط الرحلات" Trip planner.html
  // ================================================================

  // عناصر الفلترة
  const destinationSelect = document.getElementById("destination"); // القائمة المنسدلة لاختيار الوجهة الرئيسية
  const generateBtn       = document.getElementById("generateTripsBtn"); // زر توليد/عرض المسارات حسب الوجهة

  // كروت المسارات
  const tripCardsWrapper = document.getElementById("suggestedTrips"); // الحاوية التي تحتوي كروت المسارات المقترحة
  const tripCards        = tripCardsWrapper
    ? tripCardsWrapper.querySelectorAll(".trip-card") // إذا وُجدت الحاوية، جلب كل الكروت التي تحمل كلاس trip-card
    : []; // إن لم توجد الحاوية، استخدم مصفوفة فارغة حتى لا يحدث خطأ

  // فلترة حسب الوجهة الرئيسية فقط
  function filterTrips() { // دالة تقوم بفلترة الكروت حسب الوجهة المختارة
    if (!destinationSelect || !tripCards.length) return; // إذا لم توجد قائمة الوجهات أو لا توجد كروت، لا تفعل شيئًا

    const destValue = destinationSelect.value; // قراءة القيمة المختارة من قائمة الوجهات

    tripCards.forEach(function (card) { // المرور على كل كرت مسار
      const cardDest = card.dataset.destination || ""; // قراءة الوجهة المرتبطة بهذا الكرت من data-destination
      let show = true; // متغير افتراضي لعرض الكرت

      if (destValue && cardDest !== destValue) { // إذا تم اختيار وجهة، وهذا الكرت لا يطابقها
        show = false; // لا نعرض هذا الكرت
      }

      card.style.display = show ? "block" : "none"; // إظهار/إخفاء الكرت بناءً على نتيجة الفلترة
    });
  }

  // تشغيل الفلترة عند الضغط على الزر
  if (generateBtn && destinationSelect && tripCards.length) { // التأكد من وجود زر التوليد والقائمة والكروت
    generateBtn.addEventListener("click", filterTrips); // عند الضغط على الزر، استدعِ دالة الفلترة
  }

  // أزرار "إضافة إلى خطتي"
  const addToPlanButtons = document.querySelectorAll(".add-to-plan"); // جلب جميع الأزرار التي تضيف المسار إلى الخطة

  // دالة ترجع نسخة موحّدة من الكرت للتخزين
  function getCardHtmlForStorage(card) { // دالة لإنشاء نسخة HTML موحدة للكرت قبل التخزين
    const clone = card.cloneNode(true); // إنشاء نسخة كاملة من الكرت

    // نشيل زر الإضافة من النسخة اللي رايحة للتخزين
    const addBtn = clone.querySelector(".add-to-plan"); // البحث عن زر "إضافة إلى خطتي" داخل النسخة
    if (addBtn) addBtn.remove(); // إزالة زر الإضافة من النسخة المخزنة

    // لو في زر حذف داخل نسخة الخطة لا نخزّنه
    const removeBtn = clone.querySelector(".remove-trip-btn"); // البحث عن زر الحذف في النسخة
    if (removeBtn) removeBtn.remove(); // حذف زر الحذف أيضًا إذا موجود

    return clone.outerHTML.trim(); // إعادة HTML النهائي للكرت بدون الأزرار الإضافية
  }

  // عند تحميل الصفحة: نضبط شكل الأزرار حسب الموجود في التخزين
  (function initAddButtonsState() { // دالة فورية التنفيذ لضبط حالة الأزرار عند فتح الصفحة
    const stored = getStoredCards(); // الحصول على الكروت المحفوظة في LocalStorage

    addToPlanButtons.forEach(function (btn) { // المرور على كل زر "إضافة إلى خطتي"
      const card = btn.closest(".card"); // جلب الكرت الذي يحتوي على هذا الزر
      if (!card) return; // إذا لم يتم إيجاد الكرت، نخرج

      const html = getCardHtmlForStorage(card); // أخذ النسخة الموحدة من الكرت (كما تُخزّن)

      if (stored.includes(html)) { // إذا كانت هذه النسخة موجودة بالفعل في التخزين
        btn.textContent = "تمت الإضافة إلى الخطة"; // تغيير نص الزر للإشارة أنه تمت إضافته
        btn.classList.add("in-plan"); // إضافة كلاس in-plan لتغيير الشكل إن لزم
      }
    });
  })();

  // عند الضغط على الزر: إضافة / إزالة من الخطة + تغيير النص
  addToPlanButtons.forEach(function (btn) { // المرور على جميع أزرار الإضافة
    btn.addEventListener("click", function (e) { // عند الضغط على زر الإضافة
      e.preventDefault(); // منع أي سلوك افتراضي للزر/الرابط

      const card = this.closest(".card"); // جلب الكرت المرتبط بهذا الزر
      if (!card) return; // إذا لم يُعثر على كرت، نخرج

      const html = getCardHtmlForStorage(card); // أخذ النسخة الموحدة من الكرت للتخزين
      let cardsArr = getStoredCards(); // جلب المصفوفة الحالية للكروت المحفوظة

      const index = cardsArr.indexOf(html); // التحقق من وجود هذا الكرت في المصفوفة

      // الكرت موجود مسبقاً → نحذفه من الخطة
      if (index !== -1) { // إذا الكرت موجود
        cardsArr.splice(index, 1); // حذفه من المصفوفة
        setStoredCards(cardsArr); // حفظ المصفوفة بعد التعديل

        this.textContent = "إضافة إلى خطتي"; // إعادة نص الزر للوضع الأصلي
        this.classList.remove("in-plan"); // إزالة كلاس in-plan
      }
      // الكرت غير موجود → نضيفه إلى الخطة
      else {
        cardsArr.push(html); // إضافة نسخة الكرت للمصفوفة
        setStoredCards(cardsArr); // حفظ المصفوفة بعد الإضافة

        this.textContent = "تمت الإضافة إلى الخطة"; // تحديث نص الزر
        this.classList.add("in-plan"); // إضافة كلاس in-plan
        // لو تبي ينقلك مباشرة لصفحة خطتك فك التعليق:
        // window.location.href = "myplan.html";
      }
    });
  });

  // ================================================================
  // 2) صفحة "خطة رحلتي" myplan.html
  // ================================================================

  const cardsContainer     = document.getElementById("planCardsContainer");   // الحاوية التي ستُعرض فيها كروت الخطة
  const planPreviewText    = document.getElementById("planPreviewText");      // النص التعريفي تحت عنوان "خطة رحلتي"
  const viewPlanBtn        = document.getElementById("viewPlanBtn");          // زر عرض الخطة على شكل نص
  const downloadPlanPdfBtn = document.getElementById("downloadPlanPdfBtn");   // زر تحميل الخطة كـ PDF للطباعة
  const shareWhatsAppBtn   = document.getElementById("shareWhatsAppBtn");     // زر مشاركة الخطة عبر واتساب
  const modalOverlay       = document.getElementById("tripPlanModalOverlay"); // خلفية المودال الذي يعرض الخطة النصية
  const modalList          = document.getElementById("tripPlanModalList");    // قائمة العناصر داخل المودال
  const closeModalBtns     = document.querySelectorAll(".close-trip-plan-modal"); // الأزرار المستخدمة لإغلاق المودال

  const storedCards = getStoredCards(); // جلب الكروت المحفوظة من LocalStorage لاستخدامها في صفحة الخطة

  // عرض الكروت في صفحة myplan مع زر حذف داخل كل كرت
  if (cardsContainer) { // التأكد من أن الحاوية موجودة في الصفحة
    if (!storedCards.length) { // إذا لم تكن هناك كروت محفوظة
      if (planPreviewText) { // إذا عنصر النص موجود
        planPreviewText.textContent = "لا توجد أي عناصر محفوظة بعد."; // عرض رسالة تفيد بعدم وجود مسارات
      }
    } else {
      storedCards.forEach(function (html) { // المرور على كل كرت مخزن كنص HTML
        // نفك الـ HTML إلى عنصر فعلي
        const wrapper = document.createElement("div"); // إنشاء عنصر div مؤقت للفك
        wrapper.innerHTML = html.trim(); // وضع HTML الكرت داخله
        const card = wrapper.firstElementChild; // أخذ أول عنصر (الكرت نفسه)
        if (!card) return; // إذا لم يكن هناك كرت، تجاوز

        // نضيف زر حذف داخل الكرت
        const body = card.querySelector(".card-body") || card; // جلب جسم الكرت أو الكرت نفسه لو لم يوجد card-body
        const removeBtn = document.createElement("button"); // إنشاء زر جديد
        removeBtn.className = "remove-trip-btn"; // إضافة كلاس زر الحذف
        removeBtn.textContent = "حذف المسار"; // نص الزر
        body.appendChild(removeBtn); // إلحاق الزر داخل الكرت

        cardsContainer.appendChild(card); // إضافة الكرت إلى الحاوية في صفحة "خطة رحلتي"
      });

      if (planPreviewText) { // إذا النص تحت العنوان موجود
        planPreviewText.textContent = `تمت إضافة ${storedCards.length} مسارًا إلى خطتك.`; // عرض عدد المسارات التي تم حفظها في الخطة
      }
    }
  }

  // دالة تساعدنا نستخرج (العنوان + الوصف) من كل كرت كجملة واحدة
  function extractLinesFromCards() { // دالة تجمع نصوص الكروت (العنوان + الوصف) في شكل جمل
    const lines = []; // مصفوفة لتخزين الجمل
    if (!cardsContainer) return lines; // إذا لا يوجد حاوية كروت، نعيد مصفوفة فارغة

    const cards = cardsContainer.querySelectorAll(".card"); // جلب جميع الكروت داخل الحاوية
    cards.forEach(function (card) { // المرور على كل كرت
      const titleEl = card.querySelector(".card-title"); // البحث عن عنصر العنوان داخل الكرت
      const textEl  = card.querySelector(".card-text");  // البحث عن عنصر نص الوصف داخل الكرت

      const titleText = titleEl ? titleEl.textContent.trim() : ""; // الحصول على نص العنوان إذا وجد
      const descText  = textEl ? textEl.textContent.trim()  : ""; // الحصول على نص الوصف إذا وجد

      const line =
        (titleText || "مسار بدون عنوان") + // إذا لا يوجد عنوان نستخدم نص افتراضي
        (descText ? " – " + descText : ""); // إذا يوجد وصف نلحقه بعد شرطة طويلة

      lines.push(line); // إضافة الجملة الناتجة لمصفوفة الأسطر
    });

    return lines; // إعادة جميع الجمل المستخرجة
  }

  // عرض الخطة كنص داخل المودال
  if (viewPlanBtn && modalOverlay && modalList && cardsContainer) { // التأكد من وجود جميع العناصر المطلوبة
    viewPlanBtn.addEventListener("click", function () { // عند الضغط على زر "عرض الخطة"
      const lines = extractLinesFromCards(); // الحصول على جميع الجمل المستخلصة من الكروت
      modalList.innerHTML = ""; // تفريغ قائمة المودال قبل إعادة تعبئتها

      if (!lines.length) { // إذا لا توجد أي أسطر
        const li = document.createElement("li"); // إنشاء عنصر قائمة
        li.textContent = "لا توجد عناصر في الخطة حتى الآن."; // وضع نص افتراضي
        modalList.appendChild(li); // إضافة العنصر إلى القائمة
      } else {
        lines.forEach(function (line) { // المرور على كل جملة
          const li = document.createElement("li"); // إنشاء عنصر قائمة جديد
          li.textContent = line; // وضع الجملة بداخله
          modalList.appendChild(li); // إضافته إلى القائمة في المودال
        });
      }

      modalOverlay.style.display = "flex"; // إظهار المودال بوضعية flex
    });
  }

  // إغلاق المودال
  if (closeModalBtns && modalOverlay) { // التأكد من وجود أزرار الإغلاق والمودال
    closeModalBtns.forEach(function (btn) { // المرور على كل زر إغلاق
      btn.addEventListener("click", function () { // عند الضغط على زر الإغلاق
        modalOverlay.style.display = "none"; // إخفاء المودال
      });
    });

    modalOverlay.addEventListener("click", function (e) { // عند الضغط على خلفية المودال
      if (e.target === modalOverlay) { // إذا كان الضغط على الخلفية نفسها وليس على المحتوى
        modalOverlay.style.display = "none"; // إخفاء المودال
      }
    });
  }

  // تحميل الخطة PDF
  if (downloadPlanPdfBtn && cardsContainer) { // التأكد من وجود زر التحميل وحاوية الكروت
    downloadPlanPdfBtn.addEventListener("click", function () { // عند الضغط على زر تحميل PDF
      const lines = extractLinesFromCards(); // استخراج الجمل من الكروت

      if (!lines.length) { // إذا لا توجد أي جمل
        return; // لا نفعل شيئًا
      }

      let content = ` 
        <!DOCTYPE html>
        <html lang="ar" dir="rtl">
        <head>
          <meta charset="UTF-8">
          <title>خطة رحلتي - رحول</title>
          <style>
            body {
              font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif;
              direction: rtl;
              text-align: right;
              padding: 40px 0;
              margin: 0;
              background: #f3f3f3;
            }
            .plan-wrapper {
              display: flex;
              justify-content: center;
              align-items: flex-start;
            }
            .plan-card {
              background: #ffffff;
              border-radius: 18px;
              padding: 32px 32px 24px;
              max-width: 800px;
              width: 90%;
              box-shadow: 0 10px 30px rgba(0,0,0,0.12);
            }
            .plan-header {
              display: flex;
              justify-content: space-between;
              align-items: center;
              margin-bottom: 24px;
              gap: 16px;
            }
            .plan-title {
              font-size: 26px;
              font-weight: 700;
              margin: 0;
            }
            .plan-logo img {
              height: 60px;
              filter: drop-shadow(0 8px 28px rgba(0,0,0,0.75));
            }
            .plan-list {
              list-style: none;
              padding: 0;
              margin: 0;
            }
            .plan-list li {
              margin-bottom: 10px;
              font-size: 16px;
              position: relative;
              padding-right: 18px;
            }
            .plan-list li::before {
              content: "•";
              position: absolute;
              right: 0;
              top: 0;
              color: #720f0f;
              font-size: 18px;
            }
            .footer {
              margin-top: 28px;
              text-align: center;
              font-size: 12px;
              color: #777;
            }
          </style>
        </head>
        <body>
          <div class="plan-wrapper">
            <div class="plan-card">
              <div class="plan-header">
                <h1 class="plan-title">خطة رحلتي</h1>
                <div class="plan-logo">
                  <img src="images/logo.png" alt="شعار رحول">
                </div>
              </div>
              <ul class="plan-list">
      `; // إغلاق النص متعدد الأسطر لمحتوى الـ HTML

      lines.forEach(function (line) { // المرور على كل سطر خطة
        const safe = line
          .replace(/&/g, "&amp;") // استبدال علامة & حتى لا تكسر HTML
          .replace(/</g, "&lt;") // استبدال < حتى لا تُفسر كوسم
          .replace(/>/g, "&gt;"); // استبدال > لنفس السبب
        content += `<li>${safe}</li>`; // إضافة السطر كعنصر قائمة في الوثيقة
      });

      content += ` 
              </ul>
              <div class="footer">
                &copy; ${new Date().getFullYear()} رحول - جميع الحقوق محفوظة.
              </div>
            </div>
          </div>
        </body>
        </html>
      `;

      const printWindow = window.open("", "_blank"); // فتح نافذة/تبويب جديد لعرض الخطة للطباعة
      if (!printWindow) { // إذا المتصفح منع فتح النوافذ
        return; // لا نكمل
      }

      printWindow.document.open(); // فتح مستند النافذة الجديدة
      printWindow.document.write(content); // كتابة محتوى HTML الذي أعددناه
      printWindow.document.close(); // إغلاق المستند بعد الكتابة
      printWindow.focus(); // تركيز النافذة الجديدة
      printWindow.print(); // استدعاء مربع الطباعة من المتصفح
    });
  }

  // مشاركة الخطة عبر واتساب
  if (shareWhatsAppBtn && cardsContainer) { // التأكد من وجود زر المشاركة وحاوية الكروت
    shareWhatsAppBtn.addEventListener("click", function () { // عند الضغط على زر واتساب
      const lines = extractLinesFromCards(); // استخراج الجمل من الكروت

      if (!lines.length) { // إذا لا توجد أي عناصر في الخطة
        return; // لا نفعل شيئًا
      }

      const message =
        "خطة رحلتي:\n\n" + // عنوان الرسالة
        lines.map(line => "• " + line).join("\n"); // تحويل كل سطر إلى نقطة • ثم دمجها في نص واحد

      const url = "https://wa.me/?text=" + encodeURIComponent(message); // إنشاء رابط واتساب مع تشفير النص
      window.open(url, "_blank"); // فتح رابط واتساب في تبويب جديد
    });
  }

  // زر حذف داخل كل كرت في صفحة myplan
  if (cardsContainer) { // التأكد من وجود حاوية الكروت
    cardsContainer.addEventListener("click", function (e) { // إضافة حدث عام على الحاوية لمراقبة ضغط الأزرار
      if (!e.target.classList.contains("remove-trip-btn")) return; // إذا العنصر المضغوط عليه ليس زر حذف، لا نفعل شيئًا

      const card = e.target.closest(".card"); // جلب الكرت الذي يحتوي زر الحذف
      if (!card) return; // إذا لم يُعثر على كرت، نخرج

      // نحذف الكرت من الصفحة
      card.remove(); // إزالة الكرت من DOM

      // نعيد بناء المصفوفة من الكروت الباقية ونحدّث localStorage
      const newCards = []; // مصفوفة جديدة للكروت الباقية
      cardsContainer.querySelectorAll(".card").forEach(function (c) { // المرور على الكروت المتبقية
        const clone = c.cloneNode(true); // عمل نسخة لكل كرت
        const btn = clone.querySelector(".remove-trip-btn"); // البحث عن زر الحذف في النسخة
        if (btn) btn.remove(); // إزالة زر الحذف حتى لا يُخزن في LocalStorage
        newCards.push(clone.outerHTML); // إضافة HTML الكرت إلى المصفوفة
      });
      setStoredCards(newCards); // حفظ المصفوفة الجديدة في LocalStorage

      // تحديث النص فوق
      if (planPreviewText) { // إذا عنصر النص موجود
        if (newCards.length === 0) { // إذا لم يبق أي مسار
          planPreviewText.textContent = "لا توجد أي عناصر محفوظة بعد."; // عرض رسالة بعدم وجود عناصر
        } else {
          planPreviewText.textContent = `تمت إضافة ${newCards.length} مسارًا إلى خطتك.`; // عرض عدد المسارات المتبقية
        }
      }
    });
  }

  // دالة التوست القديمة (معطلة)
  function showToast(message) { // دالة لعرض تنبيه (حاليًا فارغة ومتعمدة)
    // فاضية متعمد
  }

}); // نهاية eventListener لـ DOMContentLoaded لمخطط الرحلات وخطة الرحلة
