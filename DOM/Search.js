// 2.1 Поиск по ID (возвращает один элемент)
const productsContainer = document.getElementById("products");
const totalPriceElement = document.getElementById("total-price");
console.log("Контейнер товаров:", productsContainer);

// 2.2 Поиск по селектору (возвращает первый подходящий элемент)
const cartElement = document.querySelector(".cart");
console.log("Блок корзины:", cartElement);

// 2.3 Поиск по селектору (возвращает все элементы)
const allButtons = document.querySelectorAll("button");
console.log("Все кнопки:", allButtons);

// 2.4 Поиск внутри элемента
const cartItemsList = document.querySelector("#cart-items");
console.log("Список корзины:", cartItemsList);
