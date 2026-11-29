# Домашня робота з JavaScript і React

## Онлайн-демо

[Усі завдання на GitHub Pages](https://mark1ns1de.github.io/education-web-homework/)

- [Цікавий факт дня](https://mark1ns1de.github.io/education-web-homework/facts/)
- [Інтерактивний каталог студентів](https://mark1ns1de.github.io/education-web-homework/students/)
- [Movie Watchlist](https://mark1ns1de.github.io/education-web-homework/movie-watchlist/)


## Завдання 1. Генератор випадкових фактів

Відкрийте `facts/index.html` у браузері та натисніть «Отримати факт». Для запиту до [Useless Facts API](https://uselessfacts.jsph.pl/api/v2/facts/random?language=en) потрібен інтернет.

## Завдання 2. Каталог студентів

`StudentCard` отримує ім’я, вік і курс через props. `Counter` зберігає кількість відвідувань у `useState`.

```sh
cd students
npm ci
npm run dev
```

Відкрийте адресу, яку покаже Vite. Для React-проєктів підійде Node.js 22.12+ або 24 LTS.

## Завдання 3. Інтерактивний каталог студентів

Запускається з тієї самої папки `students`. Оберіть курс у фільтрі або приховайте картки. Лічильник показує кількість видимих карток.

## Завдання 4. Movie Watchlist

Додавайте фільми за назвою й жанром. Кнопка на картці змінює статус перегляду. Обидва лічильники оновлюються разом зі списком, а список зберігається в `localStorage` цього браузера.

```sh
cd movie-watchlist
npm ci
npm run dev
```

## Версії

| Тег | Зміни |
| --- | --- |
| `task-1` | Генератор випадкових фактів |
| `task-2` | Картки студентів і лічильник відвідувань |
| `task-3` | Фільтр, показ і приховування карток, кількість видимих студентів |
| `task-4` | Movie Watchlist зі збереженням у браузері |
