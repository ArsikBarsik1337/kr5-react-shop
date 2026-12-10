# Контрольная работа №5

Тема: «Компонентная frontend-разработка на React или Vue с подготовкой проекта к подключению backend API».

## Практическая работа №19

Выполнено:

- создан проект `kr5-react-shop` через Vite;
- проект запущен локально;
- очищен демонстрационный шаблон;
- подготовлена структура папки `src`;
- создан файл `src/data/products.js`;
- создан компонент `Header`;
- создан компонент `ProductCard`;
- создан компонент `ProductList`;
- товары выводятся через React-компоненты;
- данные передаются через props;
- список товаров выводится через `map()`;
- для элементов списка используется `key`;
- добавлены базовые стили.

## Практическая работа №20

Тема: «React: управление состоянием интерфейса. useState, обработчики событий, поиск, фильтрация и сортировка товаров».

Выполнено:

- создан компонент `CatalogPage`;
- создан компонент `CatalogControls`;
- функции обработки товаров вынесены в `src/utils/productUtils.js`;
- реализовано состояние поисковой строки через `useState`;
- реализовано состояние выбранной категории;
- реализовано состояние сортировки;
- реализован поиск товаров по названию;
- реализована фильтрация товаров по категории;
- реализована сортировка товаров;
- реализован вывод количества найденных товаров;
- реализовано пустое состояние каталога;
- добавлен базовый счётчик добавленных товаров;
- компоненты связаны через props.

## Структура React-компонентов

- `CatalogPage` — хранит состояние каталога.
- `CatalogControls` — отображает поле поиска, фильтр и сортировку.
- `ProductList` — отображает список товаров.
- `ProductCard` — отображает карточку одного товара.

## Примечание

Полноценная корзина, сохранение в `localStorage`, избранное и расширенная форма будут относиться к следующим этапам или самостоятельным доработкам.

.order-page {
  display: grid;
  gap: 24px;
  margin-top: 32px;
}

.order-page__header {
  display: grid;
  gap: 8px;
}

.order-page__header h2,
.order-page__header p {
  margin: 0;
}

.order-form {
  display: grid;
  gap: 16px;
  padding: 20px;
  background-color: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 12px;
}

.form-field {
  display: grid;
  gap: 6px;
}

.form-field__label {
  font-weight: 600;
}

.form-field__control {
  width: 100%;
  padding: 10px 12px;
  font: inherit;
  border: 1px solid #9ca3af;
  border-radius: 8px;
}

.form-field__control--error {
  border-color: #b91c1c;
}

.form-field__error {
  margin: 0;
  color: #b91c1c;
  font-size: 14px;
}

.order-form__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.order-form__submit,
.order-form__reset {
  padding: 10px 14px;
  font: inherit;
  border-radius: 8px;
  cursor: pointer;
}

.order-form__submit {
  color: #ffffff;
  background-color: #2563eb;
  border: none;
}

.order-form__reset {
  color: #1f2937;
  background-color: #ffffff;
  border: 1px solid #9ca3af;
}

.form-message {
  margin: 0;
  padding: 12px;
  background-color: #eff6ff;
  border: 1px solid #bfdbfe;
  border-radius: 8px;
}


## Структура проекта

```text
kr5-react-shop/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── ProductCard.jsx
│   │   └── ProductList.jsx
│   ├── data/
│   │   └── products.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── README.md
└── package.json
```