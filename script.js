// ==================== МОБИЛЬНОЕ МЕНЮ ====================
// Находим элементы в DOM (Document Object Model)
const burger = document.querySelector('.burger'); // Кнопка гамбургер
const nav = document.querySelector('.nav-links'); // Навигационное меню
const navLinks = document.querySelectorAll('.nav-links li'); // Все ссылки в меню

// Добавляем обработчик события клика на гамбургер
burger.addEventListener('click', () => {
    // Переключаем класс nav-active для показа/скрытия меню
    nav.classList.toggle('nav-active');
    
    // Анимация ссылок (появляются по очереди)
    navLinks.forEach((link, index) => {
        if (link.style.animation) { // Если анимация уже есть
            link.style.animation = ''; // Убираем её
        } else { // Если анимации нет
            // Добавляем анимацию с задержкой для каждой ссылки
            link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
        }
    });
    
    // Анимация превращения гамбургера в крестик
    burger.classList.toggle('toggle');
});

// ==================== ПЛАВНАЯ ПРОКРУТКА ====================
// Находим все ссылки, которые начинаются с #
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    // Добавляем обработчик клика на каждую ссылку
    anchor.addEventListener('click', function (e) {
        e.preventDefault(); // Предотвращаем стандартный переход
        
        // Находим целевой элемент по id из href
        const target = document.querySelector(this.getAttribute('href'));
        
        // Если элемент найден
        if (target) {
            // Прокручиваем к нему плавно
            target.scrollIntoView({
                behavior: 'smooth', // Плавная прокрутка
                block: 'start' // Прокрутить к началу элемента
            });
            
            // Закрываем мобильное меню если оно открыто
            if (nav.classList.contains('nav-active')) {
                nav.classList.remove('nav-active');
            }
        }
    });
});

// ==================== ОБРАБОТКА ФОРМЫ ====================
// Находим форму по id
const contactForm = document.getElementById('contactForm');

// Добавляем обработчик отправки формы
contactForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Предотвращаем стандартную отправку
    
    // Получаем значения полей
    const name = document.getElementById('name').value; // Имя
    const email = document.getElementById('email').value; // Email
    const message = document.getElementById('message').value; // Сообщение
    
    // Простая валидация (проверка)
    if (name && email && message) { // Если все поля заполнены
        // Показываем сообщение об успехе
        alert(`Спасибо, ${name}! Ваше сообщение отправлено. Мы ответим на ${email} в ближайшее время.`);
        
        // Очищаем форму
        contactForm.reset();
    } else { // Если есть пустые поля
        alert('Пожалуйста, заполните все поля формы');
    }
});

// ==================== ИЗМЕНЕНИЕ НАВИГАЦИИ ПРИ СКРОЛЛЕ ====================
// Находим навигацию
const navbar = document.querySelector('.navbar');

// Добавляем обработчик события прокрутки
window.addEventListener('scroll', () => {
    // Если прокрутили больше 100 пикселей
    if (window.scrollY > 100) {
        // Добавляем класс для изменения стиля
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.2)'; // Увеличиваем тень
    } else { // Если вернулись наверх
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)'; // Возвращаем обычную тень
    }
});

// ==================== АНИМАЦИЯ ПРИ ПРОКРУТКЕ ====================
// Функция для проверки видимости элемента
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect(); // Получаем координаты элемента
    return (
        rect.top >= 0 && // Верх элемента виден
        rect.left >= 0 && // Левый край виден
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) && // Низ виден
        rect.right <= (window.innerWidth || document.documentElement.clientWidth) // Правый край виден
    );
}

// Находим все карточки для анимации
const cards = document.querySelectorAll('.about-card, .feature, .step');

// Добавляем класс для скрытия карточек
cards.forEach(card => {
    card.style.opacity = '0'; // Делаем прозрачными
    card.style.transform = 'translateY(20px)'; // Сдвигаем вниз
    card.style.transition = 'all 0.6s ease-out'; // Добавляем плавность
});

// Функция анимации при прокрутке
function animateOnScroll() {
    cards.forEach(card => {
        if (isElementInViewport(card)) { // Если элемент виден
            card.style.opacity = '1'; // Делаем видимым
            card.style.transform = 'translateY(0)'; // Возвращаем на место
        }
    });
}

// Запускаем проверку при прокрутке
window.addEventListener('scroll', animateOnScroll);
// Запускаем один раз при загрузке страницы
animateOnScroll();

// ==================== ДОБАВЛЕНИЕ CSS ДЛЯ АНИМАЦИИ ГАМБУРГЕРА ====================
// Создаём новый стиль динамически
const style = document.createElement('style');
style.textContent = `
    @keyframes navLinkFade {
        from {
            opacity: 0;
            transform: translateX(50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    .toggle .line1 {
        transform: rotate(-45deg) translate(-5px, 6px);
    }
    
    .toggle .line2 {
        opacity: 0;
    }
    
    .toggle .line3 {
        transform: rotate(45deg) translate(-5px, -6px);
    }
`;
// Добавляем стиль в head документа
document.head.appendChild(style);

// ==================== КОНСОЛЬНЫЙ ЛОГ ====================
// Выводим сообщение в консоль разработчика
console.log('EduFind - сайт загружен успешно! 📚');