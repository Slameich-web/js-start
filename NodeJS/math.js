// math.js - наш собственный модуль
function calculateSum(a, b) {
  return a + b;
}

function calculateProduct(a, b) {
  return a * b;
}

function isEven(number) {
  return number % 2 === 0;
}

// Экспортируем функции для использования в других файлах
module.exports = {
  calculateSum,
  calculateProduct,
  isEven,
};

// 1. Создайте файл users.js с массивом пользователей
// 2. Экспортируйте функции для:
//    - Поиска пользователя по имени
//    - Фильтрации пользователей старше 18 лет
// 3. Импортируйте и используйте эти функции в main.js
