// 2.1 Функция для расчета общей суммы
const calculateTotal = (price, quantity) => {
  return price * quantity;
};

// 2.2 Вызов функции
const total = calculateTotal(500, 3);
console.log("Общая сумма:", total); // 1500

// 2.3 Короткая запись (если тело функции состоит из одной строки)
const calculateTotalShort = (price, quantity) => price * quantity;

// 2.4 Функция без параметров
const showWelcomeMessage = () => {
  console.log("Добро пожаловать в магазин!");
};
showWelcomeMessage();
