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

## Практическая работа №22

Тема: «React роутинг: использование маршрутизации и параметров — маршруты + параметры + страница 404».

Выполнено:

- установлен `react-router-dom`;
- приложение обёрнуто в `BrowserRouter`;
- настроены маршруты через `Routes` и `Route`;
- создана главная страница `HomePage`;
- каталог перенесён на маршрут `/catalog`;
- создана страница товара `ProductPage`;
- реализован динамический маршрут `/catalog/:productId`;
- параметр товара получен через `useParams`;
- обработана ситуация, когда товар не найден;
- создана страница заявки `/order`;
- создана страница корзины `/cart`;
- создана страница 404 `NotFoundPage`;
- навигация реализована через `NavLink`;
- карточки товаров содержат ссылки на подробную страницу;
- обновлены стили навигации и страниц.

## Маршруты приложения

| Маршрут | Компонент | Назначение |
|---|---|---|
| `/` | `HomePage` | главная страница |
| `/catalog` | `CatalogPage` | каталог товаров |
| `/catalog/:productId` | `ProductPage` | подробная страница товара |
| `/order` | `OrderPage` | форма заявки |
| `/cart` | `CartPage` | корзина или заготовка корзины |
| `*` | `NotFoundPage` | страница 404 |

## Примечание

Для внутренней навигации используется `Link` или `NavLink`, а не обычный тег `a`. Это позволяет выполнять переходы внутри SPA без полной перезагрузки страницы.

## Практическая работа №23

Тема: «Извлечение данных из API и их обработка — получение данных из API + отображение списка/деталей».

Выполнено:

- создан файл `public/products.json`;
- данные товаров перенесены из `src/data/products.js` в JSON;
- создана папка `src/api`;
- создан файл `src/api/productsApi.js`;
- реализована функция `requestJson`;
- реализована функция `getProducts`;
- реализована функция `getProductById`;
- каталог получает товары через API-слой;
- страница товара получает данные через API-слой;
- реализованы состояния загрузки и ошибки;
- реализована кнопка повторной загрузки;
- используется `AbortController` для отмены запроса;
- проект подготовлен к будущему подключению backend API.

## Источник данных

На текущем этапе используется mock-файл:

```text
public/products.json
```

## Практическая работа №24

Тема: «React forms + Material UI: улучшение интерфейса, доступные формы, сообщения об ошибках и единый визуальный стиль приложения».

Выполнено:

- установлен Material UI;
- установлены зависимости `@emotion/react`, `@emotion/styled`;
- установлены иконки `@mui/icons-material`;
- создана тема `src/theme/muiTheme.js`;
- приложение обёрнуто в `ThemeProvider`;
- подключён `CssBaseline`;
- обновлён компонент `Header`;
- обновлены карточки товаров;
- обновлены элементы управления каталогом;
- обновлена форма заявки;
- ошибки формы выводятся через `error` и `helperText`;
- сообщения формы выводятся через `Alert`;
- состояния загрузки и ошибки отображаются через компоненты Material UI;
- React Router и API-слой сохранены.

## Использованные компоненты Material UI

- `AppBar`
- `Toolbar`
- `Box`
- `Stack`
- `Card`
- `CardContent`
- `CardActions`
- `CardMedia`
- `Typography`
- `Button`
- `Chip`
- `TextField`
- `FormControl`
- `InputLabel`
- `Select`
- `MenuItem`
- `Alert`
- `CircularProgress`
- `Paper`
- `Badge`

## Примечание

Material UI используется как слой интерфейсных компонентов. Логика приложения остаётся в React-компонентах, API-слое, утилитах и состоянии.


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