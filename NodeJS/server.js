//npm install express cors

import express from "express";
import cors from "cors";

// 1.2 Создаем приложение
const app = express();
const PORT = 3001;

// 1.3 Middleware
app.use(cors()); // Разрешаем запросы с фронтенда
app.use(express.json()); // Для работы с JSON

// 1.4 Mock-данные (заменитель базы данных)
let products = [
  { id: 1, name: "Футболка", price: 1500, inStock: true },
  { id: 2, name: "Джинсы", price: 3500, inStock: true },
  { id: 3, name: "Кроссовки", price: 5000, inStock: false },
];

let cart = [];

// 1.5 Роуты (маршруты)
// Получить все товары
app.get("/api/products", (req, res) => {
  res.json(products);
});

// Добавить товар в корзину
app.post("/api/cart", (req, res) => {
  const productId = req.body.productId;
  const product = products.find((p) => p.id === productId);

  if (product) {
    cart.push(product);
    res.json({ message: "Товар добавлен в корзину!", cart });
  } else {
    res.status(404).json({ error: "Товар не найден" });
  }
});

// Получить корзину
app.get("/api/cart", (req, res) => {
  res.json(cart);
});

// 1.6 Запуск сервера
app.listen(PORT, () => {
  console.log(`🚀 Сервер запущен на http://localhost:${PORT}`);
});
