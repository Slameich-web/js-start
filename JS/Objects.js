// 3.1 Создание массива товаров
const products = [
  { id: 1, name: "Футболка", price: 500 },
  { id: 2, name: "Джинсы", price: 1500 },
  { id: 3, name: "Кроссовки", price: 3000 },
];

// 3.2 Доступ к элементам
console.log("Первый товар:", products[0].name); // Футболка
console.log("Цена джинсов:", products[1].price); // 1500

// 3.3 Метод find для поиска товара по ID
const findProductById = (id) => {
  return products.find((product) => product.id === id);
};

const foundProduct = findProductById(2);
console.log("Найденный товар:", foundProduct); // { id: 2, name: 'Джинсы', price: 1500 }
