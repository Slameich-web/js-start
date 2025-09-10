// 2.1 Простой вывод в консоль
console.log("🚀 Привет от Node.js!");

// 2.2 Работа с переменными
const student = {
  name: "Анна",
  age: 20,
  courses: ["JavaScript", "React", "Node.js"],
};

console.log(`Студент: ${student.name}`);
console.log(`Курсы: ${student.courses.join(", ")}`);

// 2.3 Простая функция
function calculateSum(a, b) {
  return a + b;
}

const result = calculateSum(5, 3);
console.log(`Результат сложения: ${result}`);

// 2.4 Работа с аргументами командной строки
console.log("Аргументы командной строки:", process.argv);

// 2.5 Экспорт функции для использования в других файлах
module.exports = { calculateSum };

// 1. Добавьте функцию calculateProduct для умножения двух чисел
// 2. Экспортируйте эту функцию вместе с calculateSum
// 3. Запустите скрипт: node main.js

// Ваш код здесь:
