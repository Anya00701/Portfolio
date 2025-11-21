// DOM Elements
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;
const langButtons = document.querySelectorAll('.lang-btn');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links a');

// Portfolio items data
const portfolioItems = [
    { 
        id: 1, 
        title: 'Визитная карточка', 
        image: 'Визитка 1 пушташ.png',
        description: 'Современный дизайн визитной карточки с минималистичным подходом. Чистые линии, профессиональная типографика и запоминающийся визуальный стиль. Идеально подходит для делового общения и создания положительного первого впечатления.',
        category: 'Графический дизайн',
        tags: ['Визитка', 'Брендинг', 'Полиграфия']
    },
    { 
        id: 2, 
        title: 'Пример Меню', 
        image: '2.png',
        description: 'Элегантный дизайн меню ресторана или кафе. Четкая структура, удобная навигация по разделам и аппетитное представление блюд. Удачное сочетание типографики и визуальных элементов создает приятное впечатление и способствует выбору блюд.',
        category: 'Графический дизайн',
        tags: ['Меню', 'Ресторан', 'Типографика']
    },
    { 
        id: 3, 
        title: 'Логотип', 
        image: '55555.png',
        description: 'Уникальный логотип, отражающий индивидуальность бренда. Современный дизайн с запоминающимися элементами. Логотип легко масштабируется и сохраняет читаемость как в больших, так и в малых размерах. Цветовая гамма подобрана с учетом психологии восприятия.',
        category: 'Брендинг',
        tags: ['Логотип', 'Айдентика', 'Фирменный стиль']
    },
    { 
        id: 4, 
        title: 'Графический дизайн', 
        image: 'Безымянный-1.png',
        description: 'Креативная работа в области графического дизайна. Сочетание различных визуальных элементов создает целостную и привлекательную композицию. Внимание к деталям и чувство стиля делают эту работу запоминающейся.',
        category: 'Графический дизайн',
        tags: ['Графика', 'Дизайн', 'Креатив']
    },
    { 
        id: 5, 
        title: 'Пример Иконок', 
        image: '1.png',
        description: 'Набор иконок в едином стиле. Каждая иконка выполнена с учетом принципов минимализма и узнаваемости. Оптимизированы для различных разрешений экранов и платформ.',
        category: 'Графический дизайн',
        tags: ['Иконки', 'UI элементы', 'Векторная графика']
    },
    { 
        id: 6, 
        title: 'Пример Сайта', 
        image: 'Frame 1.png',
        description: 'Современный дизайн веб-сайта с акцентом на удобство использования и визуальную привлекательность. Четкая структура, интуитивно понятная навигация и адаптивный дизайн обеспечивают комфортное взаимодействие с контентом на любых устройствах.',
        category: 'Веб-дизайн',
        tags: ['Сайт', 'Адаптивность', 'Интерфейс']
    },
    { 
        id: 7, 
        title: 'Интерфейс приложения', 
        image: 'Frame 5.png',
        description: 'Современный пользовательский интерфейс мобильного приложения. Интуитивно понятная навигация, продуманная типографика и приятная цветовая гамма создают комфортный пользовательский опыт. Уделено внимание деталям и удобству взаимодействия.',
        category: 'UI/UX Дизайн',
        tags: ['Мобильное приложение', 'Интерфейс', 'UX/UI']
    },
    { 
        id: 8, 
        title: 'Вторая работа', 
        image: 'Вторая работа.png',
        description: 'Дополнительный проект, демонстрирующий навыки в области дизайна. Внимание к деталям и творческий подход к решению поставленных задач. Работа отражает индивидуальный стиль и профессиональный подход к созданию визуального контента.',
        category: 'Графический дизайн',
        tags: ['Проект', 'Дизайн', 'Креатив']
    },
    { 
        id: 9, 
        title: 'Сторис', 
        image: '25.png',
        description: 'Яркие и привлекательные сторис для социальных сетей. Современный дизайн с акцентом на визуальную привлекательность и читаемость контента. Идеально подходит для привлечения внимания в ленте и увеличения вовлеченности аудитории.',
        category: 'SMM Дизайн',
        tags: ['Сторис', 'Социальные сети', 'Контент']
    },
    { 
        id: 10, 
        title: 'Постер', 
        image: 'Постер 1.png',
        description: 'Яркий и привлекающий внимание постер с современным дизайном. Эффектная типографика и сбалансированная композиция создают сильное визуальное воздействие. Идеально подходит для рекламных кампаний и мероприятий.',
        category: 'Графический дизайн',
        tags: ['Постер', 'Реклама', 'Типографика']
    },
    { 
        id: 11, 
        title: 'Карточка товара', 
        image: 'ДАРС.png',
        description: 'Элегантный дизайн карточки товара с акцентом на визуальную привлекательность. Четкая иерархия информации, приятная цветовая гамма и удобочитаемый текст делают продукт привлекательным для потенциальных покупателей.',
        category: 'UI/UX Дизайн',
        tags: ['Карточка товара', 'E-commerce', 'Интерфейс']
    },
    { 
        id: 12, 
        title: 'Пример карточек', 
        image: 'ДАРС 2.png',
        description: 'Набор карточек товаров с единым стилем и продуманной композицией. Каждая карточка содержит всю необходимую информацию о продукте, оставаясь при этом визуально легкой и привлекательной.',
        category: 'UI/UX Дизайн',
        tags: ['Набор карточек', 'E-commerce', 'Интерфейс']
    }
];

// Language translations
const translations = {
    ru: {
        home: 'Главная',
        about: 'Обо мне',
        portfolio: 'Портфолио',
        contact: 'Контакты',
        heroTitle: 'Привет, я дизайнер',
        heroSubtitle: 'Создаю визуальные решения, которые вдохновляют',
        viewWork: 'Посмотреть работы',
        aboutTitle: 'Обо мне',
        aboutText: 'Я дизайнер с опытом работы в создании визуального контента. Специализируюсь на создании постеров, логотипов и графического дизайна.',
        skillsTitle: 'Навыки',
        portfolioTitle: 'Мои работы',
        contactTitle: 'Контакты',
        telegram: 'Написать в Telegram',
        footerText: '© 2025 Все права защищены',
        poster: 'Постер'
    },
    en: {
        home: 'Home',
        about: 'About',
        portfolio: 'Portfolio',
        contact: 'Contact',
        heroTitle: 'Hi, I\'m a Designer',
        heroSubtitle: 'Creating visual solutions that inspire',
        viewWork: 'View Work',
        aboutTitle: 'About Me',
        aboutText: 'I am a designer with experience in creating visual content. I specialize in creating posters, logos, and graphic design.',
        skillsTitle: 'Skills',
        portfolioTitle: 'My Work',
        contactTitle: 'Contact Me',
        telegram: 'Message on Telegram',
        footerText: '© 2025 All Rights Reserved',
        poster: 'Poster'
    },
    tg: {
        home: 'Асосӣ',
        about: 'Дар бораи ман',
        portfolio: 'Портфолио',
        contact: 'Тамос',
        heroTitle: 'Салом, ман дизайнер ҳастам',
        heroSubtitle: 'Ҳалли визуалиро эҷод мекунама, ки ибтидо мекунад',
        viewWork: 'Дидани корҳо',
        aboutTitle: 'Дар бораи ман',
        aboutText: 'Ман дизайнери бо таҷриба дар эҷоди муҳтавои визуалӣ ҳастам. Ман ба эҷоди плакатҳо, логотипҳо ва дизайни графӣ машғулам.',
        skillsTitle: 'Малакаҳо',
        portfolioTitle: 'Корҳои ман',
        contactTitle: 'Тамос бо ман',
        telegram: 'Дар Telegram нависед',
        footerText: '© 2025 Ҳамаи ҳуқуқҳо ҳифз шудаанд',
        poster: 'Плакат'
    }
};

// Check for saved theme preference or use system preference
const savedTheme = localStorage.getItem('theme');
const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    html.setAttribute('data-theme', 'dark');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

// Check for saved language preference or use browser language
let currentLang = localStorage.getItem('language') || navigator.language.split('-')[0];
if (!['ru', 'en', 'tg'].includes(currentLang)) {
    currentLang = 'ru'; // Default to Russian if language not supported
}

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    // Set active language button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.dataset.lang === currentLang) {
            btn.classList.add('active');
        }
    });
    
    // Set initial language
    setLanguage(currentLang);
    
    // Render portfolio items
    renderPortfolio();
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navLinks.classList.contains('active')) {
                    hamburger.classList.remove('active');
                    navLinks.classList.remove('active');
                }
            }
        });
    });
});

// Theme toggle functionality
themeToggle.addEventListener('click', () => {
    const isDark = html.getAttribute('data-theme') === 'dark';
    
    if (isDark) {
        html.removeAttribute('data-theme');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('theme', 'light');
    } else {
        html.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('theme', 'dark');
    }
});

// Language switcher functionality
langButtons.forEach(button => {
    button.addEventListener('click', () => {
        const lang = button.dataset.lang;
        setLanguage(lang);
        localStorage.setItem('language', lang);
        
        // Update active button
        langButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
    });
});

// Set language function
function setLanguage(lang) {
    currentLang = lang;
    const elements = document.querySelectorAll('[data-i18n]');
    
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });
}

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking on a nav link
navLinksItems.forEach(item => {
    item.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Render portfolio items
function renderPortfolio() {
    const portfolioGrid = document.getElementById('portfolio-grid');
    if (!portfolioGrid) return;
    
    portfolioGrid.innerHTML = portfolioItems.map(item => `
        <div class="portfolio-item">
            <div class="portfolio-image-container">
                <img src="${item.image}" alt="${item.title}" class="portfolio-image">
                ${item.description ? `<div class="portfolio-description">
                    <p>${item.description}</p>
                    ${item.category ? `<span class="portfolio-category">${item.category}</span>` : ''}
                    ${item.tags ? `<div class="portfolio-tags">
                        ${item.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>` : ''}
                </div>` : ''}
            </div>
            <div class="portfolio-info">
                <h3>${item.title}</h3>
            </div>
        </div>
    `).join('');
}

// Add smooth scrolling to all links
const scroll = new SmoothScroll('a[href*="#"]', {
    speed: 800,
    speedAsDuration: true,
    offset: 80
});

// Simple polyfill for smooth scrolling
function SmoothScroll(selector, options = {}) {
    const elements = document.querySelectorAll(selector);
    const speed = options.speed || 400;
    const offset = options.offset || 0;
    
    elements.forEach(element => {
        element.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const targetPosition = targetElement.offsetTop - offset;
                const startPosition = window.pageYOffset;
                const distance = targetPosition - startPosition;
                let startTime = null;
                
                function animation(currentTime) {
                    if (startTime === null) startTime = currentTime;
                    const timeElapsed = currentTime - startTime;
                    const run = easeInOutQuad(timeElapsed, startPosition, distance, speed);
                    window.scrollTo(0, run);
                    if (timeElapsed < speed) requestAnimationFrame(animation);
                }
                
                function easeInOutQuad(t, b, c, d) {
                    t /= d/2;
                    if (t < 1) return c/2*t*t + b;
                    t--;
                    return -c/2 * (t*(t-2) - 1) + b;
                }
                
                requestAnimationFrame(animation);
            }
        });
    });
}

// Add animation on scroll
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.portfolio-item, .about-content, .hero-content, .hero-image');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Initial check for elements in viewport
window.addEventListener('load', animateOnScroll);
window.addEventListener('scroll', animateOnScroll);
