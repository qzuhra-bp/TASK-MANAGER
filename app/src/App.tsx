import { useState, type FormEvent } from 'react';
import type { Task } from './types/task';

type Theme = 'light' | 'dark';

function App() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: 'Изучить TypeScript', completed: false },
    { id: 2, title: 'Создать Task Manager', completed: true },
  ]);

  const [text, setText] = useState('');
  const [theme, setTheme] = useState<Theme>('light');

  const addTask = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedText = text.trim();
    if (!trimmedText) return;

    const newTask: Task = {
      id: Date.now(),
      title: trimmedText,
      completed: false,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
    setText('');
  };

  const toggleTask = (id: number) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const removeTask = (id: number) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  const doneCount = tasks.filter((task) => task.completed).length;

  return (
    <div className={`app-shell ${theme}`}>
      <div className="todo-card">
        <header className="todo-header">
          <div>
            <p className="eyebrow">Today</p>
            <h1>Tasks</h1>
          </div>

          <div className="header-actions">
            <span className="counter">{doneCount}/{tasks.length}</span>
            <button
              type="button"
              className="theme-toggle"
              onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
            >
              {theme === 'light' ? 'Dark' : 'Light'}
            </button>
          </div>
        </header>

        <form className="todo-form" onSubmit={addTask}>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a task"
          />
          <button type="submit">Add</button>
        </form>

        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className={task.completed ? 'task done' : 'task'}>
              <button
                type="button"
                className="check-btn"
                onClick={() => toggleTask(task.id)}
                aria-label={task.completed ? 'Отметить как не выполнено' : 'Отметить как выполнено'}
              >
                {task.completed ? '✓' : ''}
              </button>

              <span className="task-title">{task.title}</span>

              <button
                type="button"
                className="delete-btn"
                onClick={() => removeTask(task.id)}
                aria-label="Удалить задачу"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;