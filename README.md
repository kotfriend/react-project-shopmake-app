# ShopMake App

Проект інтернет-магазину ShopMake
1. Використовує локальну базу даних товарів: 50 торварів, 10 категорій
2. Кожен товар має Назву, Категорію, Ціну, Опис, статус Обраний, Наявність
3. Сайт створює масив з товарами, без мутації оригіналу
4. Каталог генеруємо з Категорій
5. Основне поле викидає картки товарів, з врахуванням вибраної Категорії, або всі, якщо не виставлена така Категорія
6. Пошук живий. Починаючи з першої літери пошуку - шукає в межах вибраної категорії
7. Модальне вікно з Обраними, куди потрапляє товар, якщо стоїть лайк
8. Модальне вікно з товаром, якщо ми натискаємо на карточку товару в основному меню
9. Модальне вікно з Корзиною, куди потрапляють товари з карточок або модального вікна обраного товару
10. Виставлена реакція на повторне натискання Кошику одного й того ж товару
11. Зміна кількості товару в корзині + одразу розрахунок загальної вартості
12. Не можливість змінити кількість менше ніж 1. Але видалення товару з корзини - окремо
13. Замовлення - в магазині фіктивне - просто очищає Стейт з товарами в корзині
14. Збереження станів сайту при перезавантажені чи відкритті сайту повторно через localStorage, синхронізуючи через useEffect
15. Використання useState для ключових моментів робьоти сайту, та без мутації ор гіналу

Запуск через app.jsx


Автор: kotfriend


<!-- # React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project. -->
