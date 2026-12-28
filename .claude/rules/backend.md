---
paths:
  - "server/**"
  - "render.yaml"
---

# Правила backend (`server/`)

Дополняют `ARCHITECTURE.md` (общая схема, «Кто за что отвечает», размер файлов, тесты рядом с файлом).
Загружаются только при работе с `server/`.

## Пакет и запуск

- Отдельный Node-пакет со своим `package.json`: Render собирает только каталог `server/`. Express 5,
  TypeScript запускается самим Node (type stripping), без сборки — поэтому только «стираемый» синтаксис
  (`erasableSyntaxOnly`) и импорты с расширением `.ts`.
- Импорты внутри пакета — через `#src/...` (поле `imports` в `server/package.json`), а не через `../`.
  Из `src/` клиента ничего не импортируем: пакеты собираются отдельно.

## Слои

```
server/src/
  index.ts          — точка входа: порт из PORT, запуск app
  app.ts            — сборка Express: CORS, роуты, обработчик ошибок
  routes/           — HTTP: читают и проверяют параметры, вызывают задачу, отдают JSON
    utils/          — утилиты роутов (queryParams.ts)
  tasks/            — сценарии (findShowsPage, getAiringToday, addFavorite, login, findSessionUser, getCached, …)
    utils/          — утилиты задач (showList.ts, showRanking.ts, pickGemPages.ts)
  storage/          — данные в памяти как база: get/set без правил (cache.ts, favorite.ts, token.ts)
  api/              — клиент TVmaze (fetch) и типы
```

- **Утилиты** — те же правила, что на клиенте (`ARCHITECTURE.md`, «Вспомогательные функции»): чистая функция
  без storage, HTTP и TVmaze; файл с одной функцией — глагол (`pickGemPages.ts`), с несколькими об одном —
  существительное (`showList.ts`: `listGenres`, `filterByGenre`, `sortShows`, `paginate`).
- **Место — рядом с пользователями,** как на клиенте: утилиты задач — в `tasks/utils/`, утилиты роутов —
  в `routes/utils/`. `server/src/utils/` — только для утилит, которые нужны нескольким слоям сразу (задачам
  и роутам); пока таких нет, этого каталога нет. Ближе, чем `tasks/utils/`, не опускаем: задача на сервере —
  один файл, а не папка (папкой она становится, только если не влезает в 120 строк).

- **Роуты** не содержат бизнес-логики: параметры → задача → ответ. Неверные параметры — `400 { error }`,
  ошибка TVmaze — `502 { error }` (общий обработчик в `app.ts`).
- **Задачи** не знают об Express и HTTP: получают параметры и возвращают данные (или результат
  вида `{ ok: false, error }`, который роут переводит в статус).
- **Storage** — обычные объекты в памяти процесса с именованными операциями (`get`, `set`, `list`, `remove`).
  Правила (свежесть кэша, порядок, повторное добавление) — в задачах, а не в storage.
- **api/** — только `fetch` к TVmaze. Ошибка ответа — `TvmazeError` со `status`, чтобы задача отличала
  «шоу не найдено» (404) от сбоя TVmaze.

## Кэш

- Обычный объект `const cache = {}` в `storage/cache.ts`. Задача `getCached(key, load)`: если такой же запрос
  к TVmaze выполнялся меньше 5 минут назад, возвращает данные из кэша, иначе обращается к TVmaze и обновляет кэш.
- Неудачный запрос не кэшируется, устаревшие записи удаляются при записи новых.
- Ключ — смысл запроса (`search:<фраза в нижнем регистре>`, `index:<page>`, `schedule:<country>`, `show:<id>`),
  поэтому фильтр, сортировка и страницы одного поиска не вызывают новых запросов к TVmaze.

## Авторизация

- Вход только по email, без пароля и регистрации (так сформулирована задача). Задача `login` нормализует email
  (`trim`, нижний регистр: `A@x.io` и `a@x.io` — один пользователь), проверяет его простым шаблоном
  и создаёт сессию: случайный токен (`randomUUID`) → email.
- Сессии — обычный объект `const session = {}` в `storage/token.ts`; живут до перезапуска процесса.
  После перезапуска все токены недействительны: клиент получает `401` и заканчивает сессию у себя.
- API: `POST /api/auth/login { email }` → `{ token, email, isAdmin }` (`400` для неверного email),
  `GET /api/auth/me` → `{ email, isAdmin }` (`401` без сессии), `POST /api/auth/logout` → `204` (идемпотентен).
- Токен приходит в заголовке `Authorization: Bearer <token>`. Middleware `routes/requireUser.ts` находит
  пользователя через задачу `findSessionUser`, кладёт email в `response.locals.email` или отвечает `401`.
  Задачи об HTTP не знают: получают email параметром.

## Избранное

- Обычный объект `const favorite = {}` в `storage/favorite.ts`: список для каждого пользователя
  (ключ — email, внутри — id шоу). Живёт до перезапуска процесса; после повторного входа под тем же email
  пользователь видит свой прежний список.
- Все роуты избранного требуют сессию (`requireUser`, `401` без неё).
- API: `GET /api/favorites` (новые первыми), `PUT /api/favorites/:id` (ответ — шоу), `DELETE /api/favorites/:id`
  (`204`). `PUT` и `DELETE` идемпотентны.
- Клиент присылает только id: данные шоу сервер берёт у TVmaze сам (через кэш), поэтому сохранить выдуманные
  данные нельзя. Неизвестное шоу — `404`, неверный id — `400`.

## Feature flags

- Обычный объект `const featureFlags = {}` в `storage/featureFlags.ts`: для каждого флага — допустимые значения
  (`values`) и текущее (`value`); значения по умолчанию — `DEFAULT_FLAGS` там же. Живут до перезапуска процесса.
  Новый флаг — одна запись в `DEFAULT_FLAGS`, остальной код не меняется.
- API: `GET /api/feature-flags` → `{ flags: { name: value } }`;
  `GET /api/feature-flags/set?name=…&value=…&key=…` → `{ name, value }`. Это `GET`, потому что флаг меняют,
  вводя адрес в браузере (требование задания). Поэтому: ключ администратора (`403` без него), `404` для
  неизвестного флага, `400` для значения не из списка, `Cache-Control: no-store` на обоих маршрутах.
- Ключ администратора — задача `isAdminKey`: переменная окружения `ADMIN_KEY` (старое имя `FEATURE_FLAGS_KEY` тоже
  работает; на Render задаём свой), без неё — `admin`. Проверка ключа,
  флага и значения — в задаче `setFeatureFlag`, роут только читает query и переводит результат в статус.

- `isAdmin` — задача `isAdminEmail`: email из `ADMIN_EMAILS` (через запятую; локально `admin@example.com`).
  Без пароля это только признак для интерфейса (ссылка на аналитику); чтение аналитики требует ключ.

## Аналитика

- Обычный объект `const analytics = {}` в `storage/analytics.ts`: события по субъекту (email или `guests` — всё без живой сессии),
  старые первыми. Живут до перезапуска процесса; задача `recordAnalyticsEvents` хранит последние 500 на субъект
  и не больше 1000 субъектов: вход — только email, скрипт мог бы создавать пользователей без конца, поэтому сверх
  лимита забывается тот, кто дольше всех не был активен. Пустая пачка субъекта не создаёт.
- API:
  - `POST /api/analytics/events { visitorId, sentAt, events }` → `204`. Автор — пользователь сессии
    (`findSessionUser`); без живой сессии — группа `guests`, **никогда не `401`**: аналитика гостя
    и забытой сессии тоже нужна, а `401` стёр бы токен на клиенте. Пачку проверяет `routes/utils/parseAnalyticsBatch`
    (до 50 событий, имя `snake_case`, только простые значения), иначе `400`.
  - `GET /api/analytics/subjects` → `{ users, guests }` (пользователи — недавно активные первыми);
    `GET /api/analytics/subjects/:id/events` → `{ sessions }` (`404` для неизвестного). Оба — только с заголовком
    `X-Admin-Key` (`routes/requireAdmin.ts`, иначе `403`) и `Cache-Control: no-store`.
- Время события — по часам сервера: клиент присылает `at` и `sentAt`, сервер сохраняет `now - (sentAt - at)`
  (`tasks/utils/toServerTime`), так неверные часы клиента не ломают порядок.
- Сессия — визиты одного браузера (`visitorId`) без паузы дольше 30 мин (`tasks/utils/splitIntoSessions`);
  новые сессии первыми, события внутри — по порядку.

## Типы ответа

- `Show`, `SearchPage` описаны и в `server/src/api/types.ts`, и в `src/api/types.ts`: пакеты собираются
  отдельно. При изменении ответа меняем оба файла.

## Тесты

- Лежат рядом с файлами и запускаются тем же `npm test` (проект Vitest `server`, окружение `node`).
  API тестов (`describe`, `it`, `expect`, `vi`, …) глобальное, как на клиенте: из `vitest` не импортируем.
  Исключения из «у каждого файла свой тест»: `index.ts` и хелперы `test*.ts` (`testServer.ts`, `api/testShows.ts`).
- Роуты тестируем через `request()` из `testServer.ts` (настоящий HTTP на свободном порту) с замоканными задачами.
- Задачи — с замоканным `api/tvmaze.ts` (или замоканными задачами нижнего уровня) и очищенным storage
  (`cacheStorage.clear()`, `favoriteStorage.clear()`, `tokenStorage.clear()`, `featureFlagStorage.reset()`) в `beforeEach`.
- Роуты с сессией: в `beforeEach` сохраняем токен (`tokenStorage.save('t1', 'ann@x.io')`) и шлём
  `Authorization: Bearer t1`.

## Деплой

- Render по `render.yaml`: каталог `server`, `npm ci`, `npm start`, health check `/api/health`.
- В production CORS разрешён только домену клиента (`CORS_ORIGIN`: адреса через запятую, `*` — часть имени хоста,
  для превью Pull Request на Netlify; `utils/parseCorsOrigin.ts`), локально — любой источник.
