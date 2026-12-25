# devboard-ui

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
