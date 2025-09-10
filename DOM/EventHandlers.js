// 3.1 Создаем кнопку программно
const button = document.createElement("button");
button.textContent = "Нажми меня";
document.body.appendChild(button);

// 3.2 Добавляем обработчик события click
button.addEventListener("click", () => {
  console.log("Кнопка была нажата!");
  alert("Привет!");
});

// 3.3 Обработчик события для существующей кнопки
// Создаем кнопку "Добавить товар"
const addProductButton = document.createElement("button");
addProductButton.textContent = "Добавить товар";
addProductButton.id = "add-product-btn";
document.body.appendChild(addProductButton);

// 3.4 Функция-обработчик
function handleAddProduct() {
  console.log("Добавляем новый товар...");
}

addProductButton.addEventListener("click", handleAddProduct);
