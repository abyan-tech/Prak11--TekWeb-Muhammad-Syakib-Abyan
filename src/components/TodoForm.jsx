import { useState } from "react";

function TodoForm({ onAddTodo }) {
  const [task, setTask] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const trimmedTask = task.trim();

    if (trimmedTask === "") {
      alert("Tugas tidak boleh kosong!");
      return;
    }

    onAddTodo(trimmedTask);
    setTask("");
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Masukkan tugas baru..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button type="submit">
        + Tambah
      </button>
    </form>
  );
}

export default TodoForm;