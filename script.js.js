// script.js
document.getElementById('feedback-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Предотвращаем стандартную отправку формы

    // 1. Собираем данные формы
    const formData = new FormData(this);
    const selectedEvents = [];

    // Получаем все выбранные мероприятия
    const checkboxes = document.querySelectorAll('input[name="events[]"]:checked');
    if (checkboxes.length === 0) {
        showMessage('Пожалуйста, выберите хотя бы одно мероприятие.', 'error');
        return;
    }

    checkboxes.forEach(checkbox => {
        selectedEvents.push(checkbox.value);
    });

    // 2. Собираем все данные в один объект
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        message: formData.get('message'),
        events: selectedEvents
    };

    // 3. Валидация (базовая)
    if (!data.name || !data.email) {
        showMessage('Пожалуйста, заполните обязательные поля (ФИО и Email).', 'error');
        return;
    }

    // 4. Имитация отправки на сервер (Замените на реальный AJAX-запрос)
    console.log('Данные для отправки:', data);
    simulateServerRequest(data)
        .then(response => {
            showMessage('Спасибо! Вы успешно записаны. Мы свяжемся с вами в ближайшее время.', 'success');
            this.reset(); // Очищаем форму
        })
        .catch(error => {
            showMessage('Произошла ошибка при отправке. Попробуйте еще раз.', 'error');
            console.error('Ошибка:', error);
        });
});

// Функция для показа сообщений
function showMessage(text, type) {
    const messageElement = document.getElementById('form-message');
    messageElement.textContent = text;
    messageElement.className = type; // Добавляем класс success или error
}

// Функция-заглушка для имитации запроса к серверу
function simulateServerRequest(data) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // В реальном проекте здесь будет fetch или axios
            // Например:
            // return fetch('/api/register', { method: 'POST', body: JSON.stringify(data) });
            Math.random() > 0.1 ? resolve({ status: 'OK' }) : reject({ status: 'Error' }); // 90% успеха для примера
        }, 1000);
    });
}