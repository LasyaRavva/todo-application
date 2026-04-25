import { useEffect, useState } from "react";

const API_BASE_URL = "http://localhost:4000/api";

function formatDate(isoString) {
  const date = new Date(isoString);
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(date);
}

export default function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [isOnline, setIsOnline] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  async function fetchTodos() {
    try {
      const response = await fetch(`${API_BASE_URL}/todos`);
      if (!response.ok) {
        throw new Error("Unable to load todos.");
      }

      const data = await response.json();
      setTodos(data);
      setIsOnline(true);
      setIsError(false);
      setMessage("");
    } catch (error) {
      setTodos([]);
      setIsOnline(false);
      setIsError(true);
      setMessage("Start the backend server to load your tasks.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchTodos();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setIsError(true);
      setMessage("Please enter a task title.");
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/todos`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ title: trimmedTitle })
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to add task.");
      }

      setTitle("");
      setIsError(false);
      setMessage("Task added.");
      fetchTodos();
    } catch (error) {
      setIsError(true);
      setMessage(error.message);
    }
  }

  async function handleDelete(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
        method: "DELETE"
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to delete task.");
      }

      setIsError(false);
      setMessage("Task deleted.");
      fetchTodos();
    } catch (error) {
      setIsError(true);
      setMessage(error.message);
    }
  }

  return (
    <div className="page-shell">
      <div className="background-orb orb-one"></div>
      <div className="background-orb orb-two"></div>

      <main className="app-card">
        <section className="hero">
          <div>
            <h1>Plan beautifully. Finish decisively.</h1>
            <p className="hero-copy">
              A polished todo experience with a connected Node.js backend for
              creating and deleting tasks in real time.
            </p>
          </div>

          <div className="hero-note">
            <span className="hero-note-label">Workflow</span>
            <p>Fast Vite dev server, responsive UI, and live API integration.</p>
          </div>
        </section>

        <section className="dashboard">
          <div className="stats-panel">
            <div>
              <p className="stats-label">Tasks in queue</p>
              <p className="stats-value">{todos.length}</p>
            </div>
            <div className={`status-pill ${isOnline ? "online" : ""}`}>
              {isOnline ? "API Online" : "Backend Offline"}
            </div>
          </div>

          <form className="todo-form" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="todo-input">
              Add a task
            </label>
            <input
              id="todo-input"
              name="title"
              type="text"
              placeholder="What needs your attention today?"
              maxLength="120"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
            />
            <button type="submit">Add Task</button>
          </form>

          <p className={`form-message ${isError ? "error" : ""}`}>{message}</p>

          <section className="list-panel">
            <div className="list-header">
              <h2>Today’s Focus</h2>
              <p>Freshly added tasks appear at the top.</p>
            </div>

            <ul className="todo-list">
              {!isLoading && todos.length === 0 ? (
                <li className="empty-state">
                  No tasks yet. Add your first one to get started.
                </li>
              ) : null}

              {todos.map((todo) => (
                <li className="todo-item" key={todo.id}>
                  <div className="todo-copy">
                    <p className="todo-title">{todo.title}</p>
                    <p className="todo-date">
                      Created {formatDate(todo.createdAt)}
                    </p>
                  </div>
                  <button
                    className="delete-button"
                    type="button"
                    onClick={() => handleDelete(todo.id)}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </section>
      </main>
    </div>
  );
}
