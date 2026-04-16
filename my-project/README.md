# Лестницы 48

Сайт компании по производству лестниц: деревянные, металлические и комбинированные лестницы под ключ.

## Стек

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- **Lucide React** (иконки)
- **Radix UI**, **Framer Motion**, **Formik**, **Yup**

## Структура проекта

- `app/` — страницы и layout (главная, каталог, проекты, контакты, о нас, карточка товара)
- `components/` — UI-компоненты (Header, Card2, New, Contact, PrivateCard, Catalog и др.)
- `data/` — данные (маршруты, карточки лестниц, отправка в Telegram)

## Запуск

```bash
npm install
npm run dev
```

Приложение будет доступно по адресу [http://localhost:3000](http://localhost:3000).

## Сборка

```bash
npm run build
npm start
```

## Скрипты

| Команда   | Описание           |
|----------|--------------------|
| `npm run dev`   | Режим разработки   |
| `npm run build` | Сборка для продакшена |
| `npm run start` | Запуск собранного приложения |
| `npm run lint`  | Проверка кода (ESLint) |

## Основные страницы

- **/** — главная (блок New с фильтрами и карточками)
- **/catalog/[slug]** — каталог по типу (ALL, WOOD, STEEL, COMBO)
- **/private/[id]** — карточка лестницы с галереей и похожими
- **/project** — проекты
- **/contact** — контакты и форма заявки
- **/about** — о компании

