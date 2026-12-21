// 1. Dark Mode Toggle Logic
const themeToggleBtn = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const htmlElem = document.documentElement;

if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    htmlElem.classList.add('dark');
    themeIcon.classList.replace('fa-moon', 'fa-sun');
} else {
    htmlElem.classList.remove('dark');
    themeIcon.classList.replace('fa-sun', 'fa-moon');
}

themeToggleBtn.addEventListener('click', () => {
    if (htmlElem.classList.contains('dark')) {
        htmlElem.classList.remove('dark');
        localStorage.theme = 'light';
        themeIcon.classList.replace('fa-sun', 'fa-moon');
    } else {
        htmlElem.classList.add('dark');
        localStorage.theme = 'dark';
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }
});

// 2. Mobile Menu Toggle
const mobileBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-nav-link');

mobileBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// 3. Hero Image Slider Logic
const slides = document.querySelectorAll('#heroSlider .slide');
const prevBtn = document.getElementById('prevSlide');
const nextBtn = document.getElementById('nextSlide');
const dotsContainer = document.getElementById('sliderDots');
let currentSlide = 0;
let slideInterval;

slides.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.className = `w-2.5 h-2.5 rounded-full transition-all ${idx === 0 ? 'bg-white w-7' : 'bg-white/50'}`;
    dot.addEventListener('click', () => goToSlide(idx));
    dotsContainer.appendChild(dot);
});

const dots = dotsContainer.querySelectorAll('button');

function updateSlidePosition() {
    slides.forEach((slide, idx) => {
        if (idx === currentSlide) {
            slide.classList.remove('opacity-0');
            slide.classList.add('opacity-100');
        } else {
            slide.classList.remove('opacity-100');
            slide.classList.add('opacity-0');
        }
    });

    dots.forEach((dot, idx) => {
        if (idx === currentSlide) {
            dot.className = 'w-7 h-2.5 rounded-full bg-white transition-all';
        } else {
            dot.className = 'w-2.5 h-2.5 rounded-full bg-white/50 transition-all';
        }
    });
}

function goToSlide(n) {
    currentSlide = n;
    updateSlidePosition();
    resetAutoplay();
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlidePosition();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateSlidePosition();
}

nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoplay();
});

prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoplay();
});

function startAutoplay() {
    slideInterval = setInterval(nextSlide, 4500);
}

function resetAutoplay() {
    clearInterval(slideInterval);
    startAutoplay();
}

startAutoplay();

// 4. Cafe "Tian Shan Trout" Interactive Menu
const menuData = {
    trout: [
        { name: "Форель по-Тяньшаньски на гриле", price: "850 сом", desc: "Цельная свежая форель с лимоном, горными травами и легким чесночным соусом." },
        { name: "Запеченная форель в фольге со сливками", price: "920 сом", desc: "Нежнейшее филе форели в сливочно-сырном соусе с молодыми овощами." },
        { name: "Хрустящая форель в панировке", price: "780 сом", desc: "Подается с картофелем фри и фирменным соусом тар-тар." }
    ],
    main: [
        { name: "Фирменный Бешбармак", price: "950 сом", desc: "Традиционное блюдо с сочным мясом и тончайшим домашним тестом." },
        { name: "Шашлык из баранины / говядины", price: "450 сом / порция", desc: "Ароматный шашлык на углях с маринованным луком." },
        { name: "Детские Наггетсы с Пюре", price: "380 сом", desc: "Полезные куриные наггетсы для самых маленьких гостей." }
    ],
    drinks: [
        { name: "Фирменный Травяной Спа-Чай", price: "250 сом", desc: "Сбор из горного чабреца, мяты, ягод облепихи и натурального меда." },
        { name: "Свежевыжатый сок (Апельсин / Яблоко)", price: "220 сом", desc: "100% натуральный витаминный заряд." },
        { name: "Домашний Лимонад с ягодами", price: "300 сом / графин", desc: "Освежающий лимонад с кусочками свежих фруктов и льдом." }
    ]
};

const menuContent = document.getElementById('menuContent');
const menuTabs = document.querySelectorAll('.menu-tab-btn');

function renderMenu(category) {
    const items = menuData[category] || [];
    menuContent.innerHTML = items.map(item => `
        <div class="flex items-start justify-between p-4 rounded-2xl bg-slate-100/60 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-800/50">
            <div>
                <h4 class="font-bold text-base text-slate-900 dark:text-slate-100">${item.name}</h4>
                <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">${item.desc}</p>
            </div>
            <span class="font-extrabold text-brand-600 dark:text-brand-400 text-sm whitespace-nowrap ml-4">${item.price}</span>
        </div>
    `).join('');
}

menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        menuTabs.forEach(t => {
            t.classList.remove('bg-brand-500', 'text-white');
            t.classList.add('bg-slate-200', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
        });
        tab.classList.remove('bg-slate-200', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
        tab.classList.add('bg-brand-500', 'text-white');

        renderMenu(tab.dataset.category);
    });
});

// Initial Menu Render
renderMenu('trout');

// 5. Booking Form Submit Handling
const bookingForm = document.getElementById('bookingForm');
const successAlert = document.getElementById('formSuccessAlert');

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    successAlert.classList.remove('hidden');
    bookingForm.reset();
    setTimeout(() => {
        successAlert.classList.add('hidden');
    }, 6000);
});

// 6. Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();