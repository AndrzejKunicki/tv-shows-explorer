# TV Shows Explorer

Помогает выбрать сериал: поиск, фильтр жанров, сортировка, подборки на стартовой странице и избранное.
Данные — [TVmaze API](https://www.tvmaze.com/api) через собственный backend.

- `src/` — клиент: React + Vite + Redux Toolkit.
- `server/` — backend: Express 5 на Node 24 (TypeScript запускается напрямую, без сборки).
  Ищет в TVmaze, фильтрует по жанру, сортирует, делит на страницы и кэширует ответы TVmaze на 5 минут.

Правила архитектуры — в [ARCHITECTURE.md](ARCHITECTURE.md) (общая схема и клиент) и [.claude/rules/backend.md](.claude/rules/backend.md) (backend).

## Запуск локально

Нужен Node.js 24 или новее.

```bash
npm install
npm install --prefix server
npm run dev:server   # backend на http://localhost:3000
npm run dev          # клиент; запросы /api/... Vite проксирует на backend
```

## Скрипты

| Скрипт | Что делает |
| --- | --- |
| `npm run dev` | Клиент (Vite) |
| `npm run dev:server` | Backend с перезапуском при изменениях (`node --watch`) |
| `npm test` | Тесты клиента и backend (Vitest, два проекта) |
| `npm run lint` | oxlint по всему репозиторию |
| `npm run build` | Проверка типов клиента и сборка в `dist/` |
| `npm run typecheck:server` | Проверка типов backend |

## API

| Запрос | Ответ |
| --- | --- |
| `GET /api/shows/search?q=lost&genre=Drama&sort=rating&page=2` | Страница результатов: `items`, `page`, `pageCount`, `total`, `genres` |
| `GET /api/discover/airing-today` | Сериалы с эпизодами сегодня в США, самые популярные первыми |
| `GET /api/discover/top-rated` | Самые высоко оценённые известные сериалы (ряд «Fan favorites» и стена постеров) |
| `GET /api/discover/hidden-gems` | Высоко оценённые малоизвестные сериалы со случайных страниц индекса |
| `GET /api/favorites` | Избранное, последние добавленные первыми |
| `PUT /api/favorites/:id` | Добавить шоу в избранное (данные берутся у TVmaze), ответ — шоу |
| `DELETE /api/favorites/:id` | Убрать шоу из избранного, ответ `204` |
| `GET /api/health` | `{ "status": "ok" }` |

## Деплой

| Часть | Где | Как |
| --- | --- | --- |
| Клиент | [Netlify](https://netlify.com) | [`netlify.toml`](netlify.toml): сборка из `main`, превью на каждый Pull Request |
| Проверки | GitHub Actions | [`ci.yml`](.github/workflows/ci.yml): lint, типы, тесты и сборка на каждый PR и push в `main` |
| Backend | [Render](https://render.com), бесплатный Web Service | [`render.yaml`](render.yaml): каталог `server`, `npm ci`, `npm start` |

Настройка один раз:

1. На render.com: New → Blueprint → репозиторий `tv-shows-explorer`. Render создаст сервис по `render.yaml`
   и будет деплоить backend при каждом push в `main`.
2. На netlify.com: Add new site → Import an existing project → GitHub → `tv-shows-explorer`. Сборку Netlify
   берёт из `netlify.toml`; в Site configuration → Environment variables добавить `VITE_API_URL` = адрес сервиса
   Render (например, `https://tv-shows-explorer-api.onrender.com`) и запустить деплой заново.
3. На Render в переменных сервиса: `CORS_ORIGIN` = адрес сайта Netlify (например,
   `https://tv-shows-explorer.netlify.app`), иначе backend не ответит браузеру с этого адреса.

Адреса обычные (`/login`, `/analytics`), без `#`: на любой адрес Netlify отдаёт `index.html` (правило в `netlify.toml`).

Бесплатный Render засыпает после 15 минут без запросов: первый запрос после этого идёт до минуты,
а кэш и избранное, которые живут в памяти, обнуляются.
