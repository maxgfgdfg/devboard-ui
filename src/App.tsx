import { useEffect, useMemo, useState } from 'react';
import { SEED_TASKS } from './data/seed.ts';
import { COLUMNS } from './types.ts';
import type { ColumnId, Priority, Task } from './types.ts';

const STORAGE_KEY = 'devboard-ui:tasks:v1';

function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_TASKS;
    const parsed = JSON.parse(raw) as Task[];
    return Array.isArray(parsed) ? parsed : SEED_TASKS;
  } catch {
    return SEED_TASKS;
  }
}

export function App() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);
  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'all'>('all');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tag, setTag] = useState('feature');
  const [priority, setPriority] = useState<Priority>('medium');
  const [column, setColumn] = useState<ColumnId>('backlog');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage quota errors in restricted browsers.
    }
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    const query = search.trim().toLowerCase();
    return tasks.filter((task) => {
      if (priorityFilter !== 'all' && task.priority !== priorityFilter) return false;
      if (!query) return true;
      return (
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query) ||
        task.tag.toLowerCase().includes(query)
      );
    });
  }, [tasks, search, priorityFilter]);

  function handleAddTask(e: React.FormEvent) {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    const newTask: Task = {
      id: `t-${Date.now()}`,
      title: trimmedTitle,
      description: description.trim(),
      column,
      priority,
      tag: tag.trim() || 'general',
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
    setTitle('');
    setDescription('');
    setTag('feature');
    setPriority('medium');
    setColumn('backlog');
    setShowForm(false);
  }

  function moveTask(id: string, delta: -1 | 1) {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task;
        const idx = COLUMNS.findIndex((c) => c.id === task.column);
        const nextIdx = idx + delta;
        if (nextIdx < 0 || nextIdx >= COLUMNS.length) return task;
        return { ...task, column: COLUMNS[nextIdx].id };
      }),
    );
  }

  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  function resetDemo() {
    setTasks(SEED_TASKS);
  }

  const doneCount = tasks.filter((t) => t.column === 'done').length;

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="dot" />
          <h1>devboard-ui</h1>
          <span className="pill">
            {doneCount}/{tasks.length} done
          </span>
        </div>

        <div className="controls">
          <input
            type="search"
            className="input"
            placeholder="Search tasks or tags..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search tasks"
          />
          <select
            className="select"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as Priority | 'all')}
            aria-label="Filter by priority"
          >
            <option value="all">All priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <button type="button" className="btn btn-ghost" onClick={resetDemo}>
            Reset
          </button>
          <button type="button" className="btn btn-primary" onClick={() => setShowForm((v) => !v)}>
            {showForm ? 'Close' : '+ New Task'}
          </button>
        </div>
      </header>

      {showForm && (
        <form className="task-form" onSubmit={handleAddTask}>
          <input
            type="text"
            className="input"
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input
            type="text"
            className="input"
            placeholder="Short description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <input
            type="text"
            className="input input-tag"
            placeholder="tag"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
          />
          <select
            className="select"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            aria-label="Task priority"
          >
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <select
            className="select"
            value={column}
            onChange={(e) => setColumn(e.target.value as ColumnId)}
            aria-label="Initial column"
          >
            {COLUMNS.map((col) => (
              <option key={col.id} value={col.id}>
                {col.title}
              </option>
            ))}
          </select>
          <button type="submit" className="btn btn-primary">
            Add
          </button>
        </form>
      )}

      <main className="board">
        {COLUMNS.map((col, colIndex) => {
          const items = filteredTasks.filter((t) => t.column === col.id);
          return (
            <section key={col.id} className="column" aria-label={col.title}>
              <div className="column-header">
                <div className="column-title">
                  <span className="col-dot" style={{ backgroundColor: col.accent }} />
                  <h2>{col.title}</h2>
                </div>
                <span className="count">{items.length}</span>
              </div>

              <div className="column-list">
                {items.length === 0 ? (
                  <p className="empty">No tasks here</p>
                ) : (
                  items.map((task) => (
                    <article key={task.id} className="card">
                      <div className="card-meta">
                        <span className={`badge badge-${task.priority}`}>{task.priority}</span>
                        <span className="tag">#{task.tag}</span>
                      </div>
                      <h3>{task.title}</h3>
                      {task.description && <p className="desc">{task.description}</p>}
                      <div className="card-actions">
                        <div className="move-group">
                          <button
                            type="button"
                            className="icon-btn"
                            disabled={colIndex === 0}
                            onClick={() => moveTask(task.id, -1)}
                            title="Move left"
                            aria-label="Move task left"
                          >
                            ←
                          </button>
                          <button
                            type="button"
                            className="icon-btn"
                            disabled={colIndex === COLUMNS.length - 1}
                            onClick={() => moveTask(task.id, 1)}
                            title="Move right"
                            aria-label="Move task right"
                          >
                            →
                          </button>
                        </div>
                        <button
                          type="button"
                          className="icon-btn danger"
                          onClick={() => deleteTask(task.id)}
                          title="Delete task"
                          aria-label="Delete task"
                        >
                          ×
                        </button>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}
