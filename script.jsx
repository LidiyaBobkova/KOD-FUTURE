 // ==========================================
// 1. БУРГЕР-МЕНЮ
// ==========================================
const burgerBtn = document.getElementById('burgerBtn');
const mainNav = document.getElementById('mainNav');

burgerBtn.addEventListener('click', () => {
    mainNav.classList.toggle('active');
});

// Закрываем меню при клике на ссылку
document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => {
        mainNav.classList.remove('active');
    });
});

// ==========================================
// 2. ПЕРЕКЛЮЧЕНИЕ ТЁМНОЙ/СВЕТЛОЙ ТЕМЫ
// ==========================================
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Проверяем, есть ли сохранённая тема в localStorage
if (localStorage.getItem('theme') === 'light') {
    body.classList.add('light-theme');
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-theme');
    
    if (body.classList.contains('light-theme')) {
        themeToggle.textContent = '☀️';
        localStorage.setItem('theme', 'light');
    } else {
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'dark');
    }
});

// ==========================================
// 3. ФОРМА ОТПРАВКИ
// ==========================================
document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email) {
        alert('Пожалуйста, заполните имя и контактные данные.');
        return;
    }

    // Имитация отправки
    alert(`✨ Спасибо, ${name}! Ваша заявка принята. Я свяжусь с вами в ближайшее время.`);
    this.reset();
});

// ==========================================
// 4. ПЛАВНАЯ ПРОКРУТКА ДЛЯ ВСЕХ ССЫЛОК (дополнительно)
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});