

// 1. تحديد العنصر الأب
var parentContainer = document.querySelector(".Cust_ul"); 
// (لو مفيش أب محدد ممكن تستخدم document وتطبق عليه الكود)

// 2. إضافة حدث واحد للأب
parentContainer.addEventListener("click", function(e) {
    
    // التأكد إن الضغطة حصلت على عنصر cust_li أو جواه
    var clickedItem = e.target.closest(".cust_li");
    
    // لو الضغطة مكنتش على cust_li، وقف الفانكشن
    if (!clickedItem) return; 

    // الخطوة أ: البحث عن العنصر اللي واخد active حاليا وشيل الكلاس منه
    var currentActive = parentContainer.querySelector(".cust_li.active");
    if (currentActive) {
        currentActive.classList.remove("active");
    }
    
    // الخطوة ب: إضافة الكلاس للعنصر الجديد المضروب عليه
    clickedItem.classList.add("active");
});


// =============================================================================
// إضافات وإصلاحات (مضافة بعد كودك، وكودك فوقها زي ما هو)
// =============================================================================

// ===== قايمة الموبايل =====
var navPage = document.querySelector(".nav_page");
var barBtn = navPage.querySelector(".bar");

barBtn.setAttribute("role", "button");
barBtn.setAttribute("tabindex", "0");
barBtn.setAttribute("aria-label", "القايمة");
barBtn.setAttribute("aria-expanded", "false");

function setMenu(isOpen) {
    navPage.classList.toggle("menu-open", isOpen);
    barBtn.setAttribute("aria-expanded", String(isOpen));
}

barBtn.addEventListener("click", function () {
    setMenu(!navPage.classList.contains("menu-open"));
});

barBtn.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setMenu(!navPage.classList.contains("menu-open"));
    }
});

navPage.querySelector("ul").addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
});

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && navPage.classList.contains("menu-open")) {
        setMenu(false);
        barBtn.focus();
    }
});

// ===== العداد التنازلي لحد يوم المؤتمر =====
var eventDate = new Date(2027, 0, 18, 9, 0, 0).getTime();
var countNums = document.querySelectorAll(".con4 ul li h5:first-child");

function pad(n) {
    return String(n).padStart(2, "0");
}

function updateCountdown() {
    var left = Math.max(eventDate - Date.now(), 0);
    var parts = [
        Math.floor(left / 86400000),
        Math.floor(left / 3600000) % 24,
        Math.floor(left / 60000) % 60,
        Math.floor(left / 1000) % 60
    ];
    parts.forEach(function (value, i) {
        countNums[i].textContent = pad(value);
    });
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ===== جدول المؤتمر: كل يوم يعرض جلساته =====
var days = [
    [
        ["09:00 am", "افتتاح المؤتمر وكلمة الرعاة", "كلمة ترحيبية وعرض لمحاور المؤتمر وأهدافه، يليها حوار مع الرعاة حول رؤيتهم لمستقبل الطاقة.", "د. خالد المطيري"],
        ["03:15 pm", "مستقبل الطاقة في المنطقة", "نظرة على اتجاهات الطلب على الطاقة في العقد القادم والفرص المتاحة أمام المستثمرين والشركات.", "د. فهد العنزي"]
    ],
    [
        ["10:00 am", "الطاقة الشمسية وتخزينها", "أحدث تقنيات الألواح وأنظمة التخزين، وتجارب عملية لمشاريع شمسية كبيرة في المنطقة.", "د. خالد المطيري"],
        ["03:15 pm", "الهيدروجين الأخضر: الفرص والتحديات", "نقاش حول تكلفة الإنتاج والنقل والتخزين، ودور الهيدروجين في تقليل الانبعاثات.", "م. عبدالرحمن الزهراني"]
    ],
    [
        ["09:30 am", "كفاءة الطاقة في المباني والمصانع", "طرق عملية لتقليل الاستهلاك دون التأثير على الإنتاج، مع أمثلة من شركات نجحت في ذلك.", "م. عبدالرحمن الزهراني"],
        ["03:15 pm", "تمويل مشاريع الطاقة المتجددة", "كيف تُبنى نماذج التمويل، وما الذي يبحث عنه المستثمرون قبل دعم أي مشروع.", "د. فهد العنزي"]
    ],
    [
        ["10:00 am", "الشبكات الذكية والتحول الرقمي", "دور البيانات والذكاء الاصطناعي في موازنة الأحمال وتقليل الفاقد في شبكات الكهرباء.", "م. عبدالرحمن الزهراني"],
        ["03:15 pm", "السلامة والاستدامة في قطاع الطاقة", "معايير السلامة الحديثة وخطط تقليل الأثر البيئي في مواقع التشغيل.", "د. خالد المطيري"]
    ],
    [
        ["09:00 am", "ورش عمل تطبيقية", "ورش صغيرة يتدرب فيها المشاركون على أدوات التحليل وتخطيط المشاريع بإشراف المتحدثين.", "د. فهد العنزي"],
        ["03:15 pm", "الجلسة الختامية وتوصيات المؤتمر", "عرض لأبرز النتائج والتوصيات، وتكريم الرعاة والمشاركين.", "د. خالد المطيري"]
    ]
];

var dayTabs = parentContainer.querySelectorAll(".cust_li");
var sessionBoxes = document.querySelectorAll(".p2_cont .cont");

function showDay(index) {
    days[index].forEach(function (session, i) {
        var spans = sessionBoxes[i].querySelectorAll("span");
        spans[0].textContent = session[0];
        sessionBoxes[i].querySelector("h1").textContent = session[1];
        sessionBoxes[i].querySelector("p").textContent = session[2];
        spans[spans.length - 1].textContent = session[3];
    });
}

dayTabs.forEach(function (tab, index) {
    // اللينك كان بيرجّع الصفحة لفوق
    tab.querySelector("a").addEventListener("click", function (e) {
        e.preventDefault();
    });
    tab.addEventListener("click", function () {
        showDay(index);
    });
});

// أول يوم يبقى مفتوح من البداية
dayTabs[0].classList.add("active");
showDay(0);

// ===== اللينكات اللي ملهاش صفحة (موقع عرض) =====
var toast = document.querySelector(".demo_toast");
var toastTimer;

document.addEventListener("click", function (e) {
    var link = e.target.closest('a[href="#"]');
    if (!link || link.closest(".Cust_ul")) return;
    e.preventDefault();
    toast.textContent = "ده موقع عرض، فالصفحة دي مش موجودة.";
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
        toast.classList.remove("show");
    }, 2500);
});
