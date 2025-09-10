// 2.1 Импорты
import { useState } from "react";
import "./App.css";

// 2.2 Главный компонент
function App() {
  // 2.3 Состояние (хук useState)
  const [count, setCount] = useState(0);

  // 2.4 Обработчик клика
  const handleClick = () => {
    setCount(count + 1);
  };

  // 2.5 JSX - возвращаем разметку
  return (
    <div className="App">
      <h1>Добро пожаловать в React! 🎉</h1>
      <div className="card">
        <button onClick={handleClick}>Кликов: {count}</button>
        <p>
          Редактируйте <code>src/App.jsx</code> и сохраните для обновления
        </p>
      </div>
    </div>
  );
}

export default App;
// 1.1 Добавьте вторую кнопку "Сброс", которая обнуляет счетчик
// 1.2 Добавьте абзац с приветствием под заголовком

// 2.1 Создайте компонент Cart для отображения корзины
// 2.2 Добавьте кнопку "Очистить корзину" в App.jsx
// 2.3 Реализуйте функционал добавления товаров в корзину
