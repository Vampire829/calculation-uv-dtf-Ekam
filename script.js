document.getElementById('calculateButton').addEventListener('click', function() {
    // Получаем данные из формы
    const stickerWidth = parseFloat(document.getElementById('sticker-width').value);
    const stickerHeight = parseFloat(document.getElementById('sticker-height').value);
    const stickerQuantity = parseInt(document.getElementById('sticker-quantity').value);
    const discountPercent = parseFloat(document.getElementById('discount-percent').value) || 0;
    const bulkDiscountChecked = document.getElementById('bulk-discount').checked; // состояние флажка автоматической скидки

    // Проверяем корректность данных
    if (isNaN(stickerWidth) || isNaN(stickerHeight) || isNaN(stickerQuantity) ||
        stickerWidth <= 0 || stickerHeight <= 0 || stickerQuantity <= 0) {
        alert('Пожалуйста, введите корректные значения.');
        return;
    }

    // Константы
    const rollWidth = 580; // Ширина рулона в мм
    const gap = 20; // Расстояние между стикерами в мм

    // Проверка, помещается ли стикер в рулон
    if (stickerWidth > rollWidth || stickerHeight > rollWidth) {
        alert('Размер стикера превышает ширину рулона (580 мм).');
        return;
    }

    // Расчёт для расположения вдоль рулона
    const stickersPerRowAlong = Math.max(1, Math.floor((rollWidth - gap) / (stickerWidth + gap)));
    const rowsPerMeterAlong = Math.max(1, Math.floor(1000 / (stickerHeight + gap)));
    const stickersPerMeterAlong = stickersPerRowAlong * rowsPerMeterAlong;
    const metersRequiredAlong = Math.ceil(stickerQuantity / stickersPerMeterAlong * 10) / 10;

    // Расчёт для расположения поперёк рулона
    const stickersPerRowAcross = Math.max(1, Math.floor((rollWidth - gap) / (stickerHeight + gap)));
    const rowsPerMeterAcross = Math.max(1, Math.floor(1000 / (stickerWidth + gap)));
    const stickersPerMeterAcross = stickersPerRowAcross * rowsPerMeterAcross;
    const metersRequiredAcross = Math.ceil(stickerQuantity / stickersPerMeterAcross * 10) / 10;

    // Выбираем оптимальный вариант
    const optimalMetersRequired = Math.min(metersRequiredAlong, metersRequiredAcross);
    const layoutDirection = metersRequiredAlong < metersRequiredAcross ?
        'Вдоль рулона' : 'Поперек рулона';

    // Определяем цену за метр в зависимости от длины
    let pricePerMeter;
    if (optimalMetersRequired <= 5) {
        pricePerMeter = 1600;
    } else if (optimalMetersRequired <= 10) {
        pricePerMeter = 1400;
    } else if (optimalMetersRequired <= 20) {
        pricePerMeter = 1200;
    } else if (optimalMetersRequired <= 50) {
        pricePerMeter = 1100;
    } else {
        pricePerMeter = 1000;
    }

    /// РАСЧЁТ СЕБЕСТОИМОСТИ
const baseAreaCm = 5 * 5; // Базовая площадь 5×5 см = 25 см²
const baseCost = 4; // Базовая себестоимость 4 руб. за 25 см²

// Переводим мм в см
const stickerWidthCm = stickerWidth / 10;
const stickerHeightCm = stickerHeight / 10;

// Площадь в см²
const currentAreaCm = stickerWidthCm * stickerHeightCm;

// Себестоимость одной наклейки
const costPerStickerSelf = (currentAreaCm / baseAreaCm) * baseCost;

// Общая себестоимость тиража
const totalCostSelf = costPerStickerSelf * stickerQuantity;

    // Итоговые расчёты (цена для клиента)
    const totalCostBeforeDiscount = Math.ceil(optimalMetersRequired * pricePerMeter);

    // Учитываем автоматическую скидку 20 %, если флажок активен
    let additionalDiscount = 0;
    if (bulkDiscountChecked) {
        additionalDiscount = 20;
    }
    const totalDiscountPercent = discountPercent + additionalDiscount;

    // Применяем скидку
    const discountAmount = totalCostBeforeDiscount * (totalDiscountPercent / 100);
    const totalCostAfterDiscount = totalCostBeforeDiscount - discountAmount;
    const costPerSticker = totalCostAfterDiscount / stickerQuantity;

    // Обновляем результаты на странице
    document.getElementById('totalCost').textContent = totalCostAfterDiscount.toLocaleString('ru-RU');
    document.getElementById('rollLength').textContent = optimalMetersRequired.toFixed(2).replace('.', ',');
    document.getElementById('layoutDirection').textContent = layoutDirection;
    document.getElementById('costPerSticker').textContent = costPerSticker.toLocaleString('ru-RU', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    // ОБНОВЛЯЕМ ДАННЫЕ ПО СЕБЕСТОИМОСТИ
    document.getElementById('costPerStickerSelf').textContent = costPerStickerSelf.toLocaleString('ru-RU', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
    document.getElementById('totalCostSelf').textContent = totalCostSelf.toLocaleString('ru-RU', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    // Отображаем информацию о скидках
    const discountInfo = document.getElementById('discountInfo');
    if (discountInfo) {
        let discountText = '';
        if (bulkDiscountChecked && discountPercent > 0) {
            discountText = `Общая скидка: ${totalDiscountPercent}% (автоматическая 20% + ваша ${discountPercent}%)`;
        } else if (bulkDiscountChecked) {
            discountText = `Автоматическая скидка 20% за закупку другой продукции`;
        } else if (discountPercent > 0) {
            discountText = `Ваша скидка: ${discountPercent}%`;
        }
        discountInfo.textContent = discountText;
    }
});

// Элементы DOM
const logo = document.getElementById('logo');
const passwordModal = document.getElementById('passwordModal');
const closeBtn = document.querySelector('.close');
const submitBtn = document.getElementById('submitPassword');
const passwordInput = document.getElementById('passwordInput');
const errorMessage = document.getElementById('errorMessage');
const costInfo = document.querySelector('.cost-info');

// Обработчик клика на «Экам»
logo.addEventListener('click', function() {
    passwordModal.style.display = 'block';
    passwordInput.value = ''; // Очищаем поле ввода
    errorMessage.style.display = 'none'; // Скрываем сообщение об ошибке
});

// Закрытие модального окна по крестику
closeBtn.addEventListener('click', function() {
    passwordModal.style.display = 'none';
});

// Закрытие модального окна при клике вне его области
window.addEventListener('click', function(event) {
    if (event.target === passwordModal) {
        passwordModal.style.display = 'none';
    }
});

// Обработка ввода пароля
submitBtn.addEventListener('click', function() {
    const password = passwordInput.value;
    const correctPassword = 'ekam123'; // Замените на свой пароль

    if (password === correctPassword) {
        // Показываем себестоимость
        costInfo.style.display = 'block';
        passwordModal.style.display = 'none';
        alert('Доступ к себестоимости открыт!');
    } else {
        errorMessage.style.display = 'block';
    }
});
