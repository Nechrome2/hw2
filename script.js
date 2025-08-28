// Ждем полной загрузки страницы
document.addEventListener('DOMContentLoaded', function() {
    console.log('Страница загружена!');
    
    // Массив с изображениями персонажей
    const images = [
        'butters.jpg',
        'cartman.png', 
        'kenny.jpg'
    ];
    
    // Текущий индекс выбранного изображения
    let currentImageIndex = 0;
    
    // Получаем элементы
    const mainImage = document.getElementById('main-image');
    const navLeftBtn = document.querySelector('.nav-btn-left');
    const navRightBtn = document.querySelector('.nav-btn-right');
    const thumbnails = document.querySelectorAll('.slider-thumbs img');
    
    // Функция для обновления главного изображения
    function updateMainImage(index) {
        mainImage.src = images[index];
        currentImageIndex = index;
        
        // Убираем класс active у всех миниатюр
        thumbnails.forEach(thumb => thumb.classList.remove('active'));
        
        // Добавляем класс active к текущей миниатюре
        thumbnails[index].classList.add('active');
        
        console.log(`Выбрано изображение: ${images[index]} (индекс ${index})`);
    }
    
    // Устанавливаем первое изображение как активное при загрузке
    updateMainImage(0);
    
    // Обработчик для кнопки "влево"
    navLeftBtn.addEventListener('click', function() {
        const newIndex = currentImageIndex > 0 ? currentImageIndex - 1 : images.length - 1;
        updateMainImage(newIndex);
        console.log('Нажата кнопка "Влево"');
    });
    
    // Обработчик для кнопки "вправо"
    navRightBtn.addEventListener('click', function() {
        const newIndex = currentImageIndex < images.length - 1 ? currentImageIndex + 1 : 0;
        updateMainImage(newIndex);
        console.log('Нажата кнопка "Вправо"');
    });
    
    // Обработчики для миниатюр
    thumbnails.forEach((thumb, index) => {
        thumb.addEventListener('click', function() {
            updateMainImage(index);
            console.log(`Нажата миниатюра ${index + 1}`);
        });
    });
});