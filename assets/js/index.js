// ^ Write your JavaScript code here

var navLinks = document.querySelectorAll(".nav-links a");
var sections = document.querySelectorAll("section");

// إزالة active من الكل
function removeActive() {
  for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].classList.remove("active", "text-primary", "font-semibold");
  }
}

// إضافة active للينك الحالي
function setActive(link) {
  removeActive();
  link.classList.add("active", "text-primary", "font-semibold");
}

// Active مع Click
for (var i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    setActive(this);
  });
}

// Active مع Scroll
window.addEventListener("scroll", function () {
  var currentSection = "";

  for (var i = 0; i < sections.length; i++) {
    var sectionTop = sections[i].offsetTop;
    var sectionHeight = sections[i].offsetHeight;

    if (
      window.scrollY >= sectionTop - 120 &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      currentSection = sections[i].getAttribute("id");
    }
  }

  if (currentSection !== "") {
    for (var j = 0; j < navLinks.length; j++) {
      if (navLinks[j].getAttribute("href") === "#" + currentSection) {
        setActive(navLinks[j]);
      }
    }
  }
});

// أول تحميل
window.addEventListener("load", function () {
  if (navLinks.length > 0) {
    setActive(navLinks[0]);
  }
});












// Theme Toggle Button
var htmlTag = document.documentElement;
var modeBtn = document.querySelector('#theme-toggle-button');
var savedTheme = localStorage.getItem('theme');

// condition to get page mood from local storage 
if (savedTheme == 'dark') {

    htmlTag.classList.add('dark');
}
else {
    htmlTag.classList.remove('dark');
}

// function to choose page mode
modeBtn.addEventListener('click', function () {

    if (htmlTag.classList.contains('dark')) {

        htmlTag.classList.remove('dark');
        localStorage.setItem('theme', 'light')
    }

    else {

        htmlTag.classList.add('dark');
        localStorage.setItem('theme', 'dark')

    }

})



    // Scroll to Top Button

    var scrollBtn = document.querySelector("#scroll-to-top")
      window.addEventListener("scroll", function(){
      
        if (window.scrollY > 300){
            scrollBtn.classList.remove("opacity-0", "invisible");
            scrollBtn.classList.add("opacity-100" , "visible");
        }
        else{
            scrollBtn.classList.remove("opacity-100", "visible");
            scrollBtn.classList.add("opacity-0", "invisible");
        }

    })
    scrollBtn.addEventListener("click" , function(){
            window.scrollTo({
                top: 0,
                behavior:"smooth"
            })
    })
//side bar
var sideBar = document.querySelector("#settings-sidebar");
var sideBtn = document.querySelector("#settings-toggle");
var closeBtn = document.querySelector("#close-settings");
function openSideBar() {
    sideBar.classList.remove("translate-x-full"),
    sideBtn.style.right = "20rem"
}
function closeSideBar() {
    sideBar.classList.add("translate-x-full"),
    sideBtn.style.right = "0"
}
sideBtn.addEventListener("click", function(){

  var isClosed = sideBar.classList.contains("translate-x-full");

  if (isClosed) {
    openSideBar()
  } else {
    closeSideBar()
  }
});

closeBtn.addEventListener("click", closeSideBar)

//color bar

var color = document.querySelector("#theme-colors-grid");
var palete = [{
        name: "Purple Blue",
        primary: "#6366f1",
        secondary: "#8b5cf6",
        accent: "#a855f7"
    }, {
        name: "Pink Orange",
        primary: "#ec4899",
        secondary: "#f97316",
        accent: "#fb923c"
    }, {
        name: "Green Emerald",
        primary: "#10b981",
        secondary: "#059669",
        accent: "#34d399"
    }, {
        name: "Blue Cyan",
        primary: "#3b82f6",
        secondary: "#06b6d4",
        accent: "#22d3ee"
    }, {
        name: "Red Rose",
        primary: "#ef4444",
        secondary: "#f43f5e",
        accent: "#fb7185"
    }, {
        name: "Amber Orange",
        primary: "#f59e0b",
        secondary: "#ea580c",
        accent: "#fbbf24"
    }];

function setActiveButton(activeBtn) {
  var buttons = color.querySelectorAll("button");

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove(
      "ring-2",
      "ring-primary",
      "ring-offset-2",
      "ring-offset-white",
      "dark:ring-offset-slate-900"
    );
  }

  activeBtn.classList.add(
    "ring-2",
    "ring-primary",
    "ring-offset-2",
    "ring-offset-white",
    "dark:ring-offset-slate-900"
  );
}

if (color) {
  color.innerHTML = "";

  for (var i = 0; i < palete.length; i++) {
    (function (theme) {
      var btn = document.createElement("button");

      btn.className =
        "w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm";

      btn.style.background =
        "linear-gradient(135deg, " +
        theme.primary +
        ", " +
        theme.secondary +
        ")";

      btn.setAttribute("title", theme.name);

      btn.addEventListener("click", function () {
        // تغيير ألوان الموقع
        setThemeColors(theme.primary, theme.secondary, theme.accent);

        // تحديد الزر الحالي
        setActiveButton(btn);

        // حفظ الثيم
        localStorage.setItem(
          "selectedTheme",
          JSON.stringify(theme)
        );
      });

      color.appendChild(btn);
    })(palete[i]);
  }
}

function setThemeColors(primary, secondary, accent) {
  document.documentElement.style.setProperty("--primary", primary);
  document.documentElement.style.setProperty("--secondary", secondary);
  document.documentElement.style.setProperty("--accent", accent);
}

var savedTheme = localStorage.getItem("selectedTheme");

if (savedTheme) {
  savedTheme = JSON.parse(savedTheme);
  setThemeColors(
    savedTheme.primary,
    savedTheme.secondary,
    savedTheme.accent
  );
}



    //font


    var font = document.querySelectorAll(".font-option")
   



var tabs = document.querySelectorAll("#portfolio-filters .portfolio-filter");
var items = document.querySelectorAll("#portfolio-grid .portfolio-item");

// إزالة Active من كل Tabs
function removeActive() {
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].classList.remove("active");
    tabs[i].setAttribute("aria-pressed", "false");
  }
}

// فلترة العناصر حسب الفئة
function filterPortfolio(category) {
  for (var i = 0; i < items.length; i++) {
    var itemCategory = items[i].getAttribute("data-category");
    if (category === "all" || itemCategory === category) {
      items[i].style.display = "block";
    } else {
      items[i].style.display = "none";
    }
  }
}

// تفعيل Tab وضبط العرض
function activateTab(tab) {
  var category = tab.getAttribute("data-filter");
  removeActive();
  tab.classList.add("active");
  tab.setAttribute("aria-pressed", "true");
  filterPortfolio(category);
}

// إضافة Event Listener لكل Tab
for (var i = 0; i < tabs.length; i++) {
  tabs[i].addEventListener("click", function () {
    activateTab(this);
  });
}

// ضبط Tab الافتراضي عند التحميل
if (tabs.length > 0) {
  activateTab(tabs[0]);
}

function q() {
    const s = document.getElementById("testimonials-carousel")
      , t = document.getElementById("prev-testimonial")
      , c = document.getElementById("next-testimonial")
      , n = document.querySelectorAll(".carousel-indicator")
      , e = document.querySelectorAll(".testimonial-card");
    if (!s || !t || !c || e.length === 0)
        return;
    let r = 0;
    const o = e.length;
    function i() {
        return window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3
    }
    let u = i()
      , d = o - u;
    function f() {
        u = i(),
        d = o - u,
        r > d && (r = d),
        r < 0 && (r = 0);
        const g = 100 / u
          , p = r * g;
        s.style.transform = `translateX(${p}%)`,
        n.forEach( (y, v) => {
            v === r ? (y.classList.add("active", "bg-accent", "scale-125"),
            y.classList.remove("bg-slate-400", "dark:bg-slate-600")) : (y.classList.remove("active", "bg-accent", "scale-125"),
            y.classList.add("bg-slate-400", "dark:bg-slate-600"))
        }
        )
    }}