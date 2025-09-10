// 4.1 Деструктуризация объекта
const product = { id: 1, name: "Футболка", price: 500 };
const { name, price } = product;
console.log("Название:", name); // Футболка
console.log("Цена:", price); // 500

// 4.2 Деструктуризация массива
const sizes = ["S", "M", "L"];
const [small, medium, large] = sizes;
console.log("Первый размер:", small); // S

// 4.3 Spread для копирования массива
const cart = ["Футболка", "Джинсы"];
const newCart = [...cart, "Кроссовки"]; // Добавляем новый элемент
console.log("Новая корзина:", newCart); // ['Футболка', 'Джинсы', 'Кроссовки']

// 4.4 Spread для копирования объекта
const updatedProduct = { ...product, price: 450 }; // Изменяем цену
console.log("Обновленный товар:", updatedProduct); // { id: 1, name: 'Футболка', price: 450 }
