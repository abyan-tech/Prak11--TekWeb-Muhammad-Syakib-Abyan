import { useState } from "react";

import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

import "./App.css";

function App() {
  // State utama daftar tugas
  const [todos, setTodos] = useState([]);

  // State filter
  const [filter, setFilter] = useState("semua");

  // Menambahkan tugas
  function addTodo(task) {
    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTodos((previousTodos) => [
      ...previousTodos,
      newTodo,
    ]);
  }

  // Mengubah status tugas
  function toggleTodo(id) {
    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  }

  // Menghapus tugas
  function deleteTodo(id) {
    setTodos((previousTodos) =>
      previousTodos.filter((todo) => todo.id !== id)
    );
  }

  // Menghitung jumlah tugas
  const totalTodos = todos.length;

  const completedTodos = todos.filter(
    (todo) => todo.completed
  ).length;

  const activeTodos = totalTodos - completedTodos;

  // Mengatur filter daftar tugas
  const filteredTodos = todos.filter((todo) => {
    if (filter === "aktif") {
      return !todo.completed;
    }

    if (filter === "selesai") {
      return todo.completed;
    }

    return true;
  });

  return (
    <div className="app">
      <main className="todo-container">

        {/* HEADER */}
        <header className="todo-header">
          <span className="header-label">PRODUCTIVITY APP</span>
          <h1>My To-Do List</h1>
          <p>Atur kegiatanmu dan selesaikan satu per satu.</p>
        </header>

        {/* FORM INPUT */}
        <section className="todo-card">
          <h2>Tambah Tugas</h2>

          <TodoForm onAddTodo={addTodo} />
        </section>

        {/* STATISTIK */}
        <section className="stats-container">
          <div className="stat-card">
            <span>Total Tugas</span>
            <strong>{totalTodos}</strong>
          </div>

          <div className="stat-card">
            <span>Belum Selesai</span>
            <strong>{activeTodos}</strong>
          </div>

          <div className="stat-card">
            <span>Selesai</span>
            <strong>{completedTodos}</strong>
          </div>
        </section>

        {/* DAFTAR TUGAS */}
        <section className="todo-card">
          <div className="list-header">
            <div>
              <h2>Daftar Tugas</h2>
              <p>Kelola aktivitas harianmu.</p>
            </div>
          </div>

          {/* FILTER */}
          <div className="filter-container">
            <button
              className={filter === "semua" ? "active" : ""}
              onClick={() => setFilter("semua")}
            >
              Semua
            </button>

            <button
              className={filter === "aktif" ? "active" : ""}
              onClick={() => setFilter("aktif")}
            >
              Aktif
            </button>

            <button
              className={filter === "selesai" ? "active" : ""}
              onClick={() => setFilter("selesai")}
            >
              Selesai
            </button>
          </div>

          {/* CONDITIONAL RENDERING */}
          {todos.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">📋</span>
              <h3>Belum ada tugas</h3>
              <p>Silakan tambahkan tugas pertamamu.</p>
            </div>
          ) : (
            <TodoList
              todos={filteredTodos}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          )}
        </section>

        {/* FOOTER */}
        <footer className="todo-footer">
          <p>My To-Do List | Praktikum React</p>
          <span>Stay Productive • Keep Moving</span>
        </footer>

      </main>
    </div>
  );
}

export default App;