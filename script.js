// Глобальные переменные
let currentGender = 'female';
let animationsEnabled = true;
let qrCode = null;

// Фразы для знакомства
const phrases = {
    female: [
        { text: "Привет, красотка! 😊", emoji: "👋" },
        { text: "Ты выглядишь восхитительно! 😍", emoji: "✨" },
        { text: "Можно с тобой познакомиться? 🌹", emoji: "🌹" },
        { text: "Ты освещаешь всё вокруг! ✨", emoji: "💫" },
        { text: "Твоя улыбка сводит с ума! 😊", emoji: "😊" },
        { text: "Дай мне шанс узнать тебя! 💕", emoji: "💕" },
        { text: "Хочу пригласить тебя на кофе ☕", emoji: "☕" },
        { text: "Ты самая красивая здесь! 💐", emoji: "💐" }
    ],
    male: [
        { text: "Привет! Как дела? 😊", emoji: "👋" },
        { text: "Ты классно выглядишь! 😎", emoji: "✨" },
        { text: "Можно познакомиться? 🙂", emoji: "🤝" },
        { text: "Давай общаться! 💬", emoji: "💬" },
        { text: "Ты интересный человек! 😊", emoji: "⭐" },
        { text: "Хочу узнать тебя лучше! 🎯", emoji: "🎯" },
        { text: "Может встретимся? ☕", emoji: "☕" },
        { text: "Давай обменяемся контактами! 📱", emoji: "📱" }
    ]
};

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    loadPhraseButtons();
    loadPhoneFromStorage();
});

// Смена пола (для девушки/парня)
function setGender(gender) {
    currentGender = gender;
    
    // Обновляем активную кнопку
    document.querySelectorAll('.gender-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-gender="${gender}"]`).classList.add('active');
    
    // Меняем цвет темы в зависимости от выбранного пола
    if (gender === 'male') {
        // Синяя тема для парня
        document.documentElement.style.setProperty('--primary-color', '#4169e1');
        document.documentElement.style.setProperty('--secondary-color', '#1e40af');
        document.querySelector('.display-screen').style.background = 'var(--bg-secondary)';
        document.querySelector('.display-screen').style.borderColor = 'var(--border-color)';
    } else {
        // Нейтральная тема для девушки (можно изменить на розовую если нужно)
        document.documentElement.style.setProperty('--primary-color', '#ff69b4');
        document.documentElement.style.setProperty('--secondary-color', '#ff1493');
        document.querySelector('.display-screen').style.background = 'var(--bg-secondary)';
        document.querySelector('.display-screen').style.borderColor = 'var(--border-color)';
    }
    
    // Обновляем фразы
    loadPhraseButtons();
    
    // Показываем первую фразу
    if (phrases[gender].length > 0) {
        showPhrase(phrases[gender][0].text);
    }
}

// Загрузка кнопок с фразами
function loadPhraseButtons() {
    const container = document.getElementById('phraseButtons');
    container.innerHTML = '';
    
    phrases[currentGender].forEach((phrase, index) => {
        const btn = document.createElement('button');
        btn.className = 'phrase-btn';
        btn.textContent = phrase.text;
        btn.onclick = () => {
            showPhrase(phrase.text);
            if (phrase.emoji) {
                showEmoji(phrase.emoji);
            }
        };
        container.appendChild(btn);
    });
}

// Показать фразу на экране
function showPhrase(text) {
    const display = document.getElementById('phraseDisplay');
    
    if (animationsEnabled) {
        display.style.animation = 'none';
        setTimeout(() => {
            display.innerHTML = `<p>${text}</p>`;
            display.style.animation = 'fadeInScale 0.5s ease';
        }, 10);
    } else {
        display.innerHTML = `<p>${text}</p>`;
    }
}

// Показать анимированный смайлик
function showEmoji(emoji) {
    if (!animationsEnabled) return;
    
    const container = document.getElementById('emojiContainer');
    const emojiElement = document.createElement('div');
    emojiElement.className = 'floating-emoji';
    emojiElement.textContent = emoji;
    
    // Случайная позиция по горизонтали
    const randomX = Math.random() * 80 + 10; // 10-90%
    emojiElement.style.left = `${randomX}%`;
    emojiElement.style.bottom = '0';
    
    container.appendChild(emojiElement);
    
    // Удаляем элемент после анимации
    setTimeout(() => {
        emojiElement.remove();
    }, 3000);
}

// Показать номер телефона
function showPhone() {
    const phoneInput = document.getElementById('phoneInput');
    const phoneDisplay = document.getElementById('phoneDisplay');
    const phone = phoneInput.value.trim();
    
    if (!phone) {
        alert('Пожалуйста, введите номер телефона!');
        return;
    }
    
    phoneDisplay.innerHTML = `
        <div class="phone-number">${phone}</div>
        <p style="margin-top: 10px; color: #666;">Позвони мне! 📞</p>
    `;
    phoneDisplay.classList.add('show');
    
    // Сохраняем в localStorage
    localStorage.setItem('userPhone', phone);
    
    // Показываем анимацию сердечек
    for (let i = 0; i < 5; i++) {
        setTimeout(() => showEmoji('❤️'), i * 200);
    }
}

// Загрузка телефона из localStorage
function loadPhoneFromStorage() {
    const savedPhone = localStorage.getItem('userPhone');
    if (savedPhone) {
        document.getElementById('phoneInput').value = savedPhone;
    }
}

// Генерация QR кода
function generateQR() {
    const socialType = document.getElementById('socialType').value;
    const socialLink = document.getElementById('socialLink').value.trim();
    const qrDisplay = document.getElementById('qrDisplay');
    
    if (!socialLink) {
        alert('Пожалуйста, введите ссылку на социальную сеть!');
        return;
    }
    
    // Валидация URL
    let validLink = socialLink;
    if (!socialLink.startsWith('http://') && !socialLink.startsWith('https://')) {
        validLink = 'https://' + socialLink;
    }
    
    // Очищаем предыдущий QR код
    qrDisplay.innerHTML = '';
    
    // Создаем контейнер для QR кода
    const qrContainer = document.createElement('div');
    qrContainer.id = 'qrcode';
    qrContainer.style.display = 'inline-block';
    qrDisplay.appendChild(qrContainer);
    
    // Генерируем новый QR код
    try {
        qrCode = new QRCode(qrContainer, {
            text: validLink,
            width: 200,
            height: 200,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });
        
        // Добавляем подпись
        const label = document.createElement('p');
        label.style.marginTop = '15px';
        label.style.color = '#666';
        label.style.fontWeight = 'bold';
        
        const icons = {
            instagram: '📷',
            vk: '🌐',
            telegram: '✈️',
            whatsapp: '💬',
            custom: '🔗'
        };
        
        label.textContent = `${icons[socialType]} Отсканируй QR код`;
        qrDisplay.appendChild(label);
        
        qrDisplay.classList.add('show');
        
        // Анимация
        for (let i = 0; i < 3; i++) {
            setTimeout(() => showEmoji('✨'), i * 300);
        }
    } catch (error) {
        console.error('Ошибка при генерации QR кода:', error);
        alert('Не удалось создать QR код. Проверьте ссылку!');
    }
}

// Переключение настроек
function toggleSettings() {
    const panel = document.getElementById('settingsPanel');
    panel.classList.toggle('show');
}

// Переключение анимаций
function toggleAnimations() {
    const checkbox = document.getElementById('animationToggle');
    animationsEnabled = checkbox.checked;
    
    if (!animationsEnabled) {
        // Очищаем контейнер с эмодзи
        document.getElementById('emojiContainer').innerHTML = '';
    }
}

// Изменение цвета темы
function changeThemeColor() {
    const color = document.getElementById('colorPicker').value;
    document.documentElement.style.setProperty('--primary-color', color);
    
    // Вычисляем более темный оттенок для secondary
    const rgb = hexToRgb(color);
    const darkerColor = `rgb(${Math.max(0, rgb.r - 30)}, ${Math.max(0, rgb.g - 30)}, ${Math.max(0, rgb.b - 30)})`;
    document.documentElement.style.setProperty('--secondary-color', darkerColor);
}

// Конвертация HEX в RGB
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

// Дополнительные эффекты при наведении (для десктопа)
document.addEventListener('DOMContentLoaded', function() {
    const displayScreen = document.querySelector('.display-screen');
    
    displayScreen.addEventListener('click', function(e) {
        if (animationsEnabled) {
            const emojis = ['❤️', '💕', '✨', '🌟'];
            const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
            showEmoji(randomEmoji);
        }
    });
});

// Предустановленные примеры для соцсетей
document.getElementById('socialType')?.addEventListener('change', function() {
    const examples = {
        instagram: 'instagram.com/username',
        vk: 'vk.com/username',
        telegram: 't.me/username',
        whatsapp: 'wa.me/79991234567',
        custom: 'example.com'
    };
    
    const input = document.getElementById('socialLink');
    if (!input.value) {
        input.placeholder = examples[this.value] || 'https://';
    }
});
