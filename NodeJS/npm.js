// 4.1 Импорт установленного пакета
const lodash = require("lodash");

// 4.2 Использование функций lodash
const numbers = [5, 2, 8, 1, 9, 3];

console.log("Исходный массив:", numbers);
console.log("Отсортированный массив:", lodash.sortBy(numbers));
console.log("Сумма массива:", lodash.sum(numbers));
console.log("Уникальные значения:", lodash.uniq([1, 2, 2, 3, 4, 4]));
/*
// 4.3 Работа с датами (используем встроенный модуль Node.js)
const fs = require("fs");
const path = require("path");

// 4.4 Создание и чтение файла
const filePath = path.join(__dirname, "data.txt");

// Запись в файл
fs.writeFileSync(filePath, "Привет от Node.js! 🎉\nЭто первая запись в файл.");

// Чтение из файла
const fileContent = fs.readFileSync(filePath, "utf8");
console.log("Содержимое файла:");
console.log(fileContent);

// 4.5 Добавление в файл
fs.appendFileSync(filePath, "\nДобавили ещё одну строку!");
console.log("Файл обновлён!");

// 4.6 Импорт наших собственных функций
const { calculateSum, calculateProduct } = require("./math");

console.log("Результат из math.js:", calculateSum(10, 5));
*/
