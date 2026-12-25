# devboard-ui

**English** · [Русский](#русский)

Minimalist dark-mode Kanban & sprint task board built with React 19, TypeScript, and Vite.

## Features

- Four workflow columns: **Backlog**, **In Progress**, **Review**, **Done**.
- Live search across title, description, and tags, plus priority filtering (`high`, `medium`, `low`).
- Inline task creation form, column movement controls, and deletion.
- Automatic `localStorage` persistence with one-click demo data reset.
- GitHub-inspired dark palette and responsive grid layout (4 / 2 / 1 columns).

## Structure

```text
src/
  types.ts      # Task, Priority, and column definitions
  data/seed.ts  # Default engineering sprint tasks
  App.tsx       # Stateful Kanban board component
  styles.css    # Theme variables and responsive layout
  main.tsx      # React entrypoint
```

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## License

MIT

---

## Русский

[English](#devboard-ui) · **Русский**

Минималистичная тёмная Kanban-доска спринтов на React 19, TypeScript и Vite.

### Возможности

- Четыре колонки рабочего процесса: **Backlog**, **In Progress**, **Review**, **Done**.
- Живой поиск по названию, описанию и тегам, плюс фильтр по приоритету (`high`, `medium`, `low`).
- Форма быстрого создания задачи, перенос между колонками и удаление.
- Автоматическое сохранение в `localStorage` и кнопка сброса к демо-данным.
- Тёмная палитра в стиле GitHub и адаптивная сетка (4 / 2 / 1 колонки).

### Структура

```text
src/
  types.ts      # Типы Task, Priority и описание колонок
  data/seed.ts  # Стартовые задачи спринта
  App.tsx       # Основной компонент Kanban-доски
  styles.css    # Переменные темы и адаптивная вёрстка
  main.tsx      # Точка входа React
```

### Запуск и сборка

```bash
npm install
npm run dev      # режим разработки
npm run build    # продакшн-сборка (tsc --noEmit && vite build)
npm run preview  # предпросмотр сборки
```

### Лицензия

MIT
