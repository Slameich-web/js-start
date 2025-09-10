// 1.1 Объявление переменных
const productName = "Футболка"; // string
let productPrice = 500; // number
const isAvailable = true; // boolean

// 1.2 Попытка изменить const (вызовет ошибку)
// productName = 'Джинсы'; // TypeError: Assignment to constant variable.

// 1.3 Изменение let (работает)
productPrice = 450; // Теперь productPrice = 450

console.log("Товар:", productName);
console.log("Цена:", productPrice);
console.log("В наличии:", isAvailable);
