// 4.1 Данные товаров
const products = [
  { id: 1, name: "Футболка", price: 500 },
  { id: 2, name: "Джинсы", price: 1500 },
  { id: 3, name: "Кроссовки", price: 3000 },
];

// 4.2 Функция для отрисовки товаров
function renderProducts() {
  productsContainer.innerHTML = ""; // Очищаем контейнер

  products.forEach((product) => {
    // Создаем элемент товара
    const productElement = document.createElement("div");
    productElement.className = "product";
    productElement.innerHTML = `
            <h3>${product.name}</h3>
            <p>Цена: ${product.price} руб.</p>
            <button class="add-to-cart" data-id="${product.id}">В корзину</button>
        `;

    // Добавляем в контейнер
    productsContainer.appendChild(productElement);
  });

  // Добавляем обработчики для кнопок "В корзину"
  document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", (event) => {
      const productId = parseInt(event.target.dataset.id);
      addToCart(productId);
    });
  });
}

// 4.3 Функция добавления в корзину
let cart = [];
let totalPrice = 0;

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (product) {
    cart.push(product);
    totalPrice += product.price;
    updateCart();
    console.log("Товар добавлен в корзину:", product.name);
  }
}

// 4.4 Функция обновления корзины
function updateCart() {
  const cartItemsList = document.getElementById("cart-items");
  cartItemsList.innerHTML = "";

  cart.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - ${item.price} руб.`;
    cartItemsList.appendChild(li);
  });

  totalPriceElement.textContent = totalPrice;
}

// 4.5 Запускаем отрисовку товаров при загрузке
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  console.log("Страница загружена!");
});
