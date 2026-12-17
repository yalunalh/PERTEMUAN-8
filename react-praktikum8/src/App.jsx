// Mengimpor useState untuk mengelola data tugas dan filter
import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  // State utama untuk menyimpan daftar tugas
  const [todos, setTodos] = useState([]);

  // State untuk menyimpan pilihan filter
  const [filter, setFilter] = useState("Semua");

  // Fungsi untuk menambahkan tugas baru
  const addTodo = (task) => {
    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false
    };

    setTodos((prevTodos) => [...prevTodos, newTodo]);
  };

  // Fungsi untuk mengubah status tugas
  const toggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Fungsi untuk menghapus tugas
  const deleteTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.filter((todo) => todo.id !== id)
    );
  };

  // Menghitung jumlah seluruh tugas dan tugas yang selesai
  const totalTodos = todos.length;
  const completedTodos = todos.filter(
    (todo) => todo.completed
  ).length;
  const activeTodos = totalTodos - completedTodos;

  // Menampilkan tugas sesuai filter yang dipilih
  const filteredTodos = todos.filter((todo) => {
    if (filter === "Aktif") return !todo.completed;
    if (filter === "Selesai") return todo.completed;
    return true;
  });

  return (
    // Tampilan utama aplikasi
    <div className="app-container">
      <main className="todo-card">
        {/* Bagian judul aplikasi */}
        <header className="app-header">
          <h1>My To-Do List</h1>
          <p className="subtitle">
            Atur kegiatanmu dan selesaikan satu per satu.
          </p>
        </header>

        {/* Menampilkan jumlah statistik tugas */}
        <section className="stats-container">
          <div className="stat-box">
            <p>Total Tugas</p>
            <h2>{totalTodos}</h2>
          </div>

          <div className="stat-box">
            <p>Belum Selesai</p>
            <h2>{activeTodos}</h2>
          </div>

          <div className="stat-box">
            <p>Tugas Selesai</p>
            <h2>{completedTodos}</h2>
          </div>
        </section>

        {/* Mengirim fungsi tambah tugas ke TodoForm melalui props */}
        <TodoForm onAddTodo={addTodo} />

        {/* Bagian daftar tugas dan filter */}
        <section className="list-section">
          <div className="filter-buttons">
            {["Semua", "Aktif", "Selesai"].map((item) => (
              <button
                key={item}
                className={
                  filter === item
                    ? "filter-button active-filter"
                    : "filter-button"
                }
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mengirim data tugas dan fungsi ke TodoList melalui props */}
          <TodoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        </section>

        {/* Bagian penutup aplikasi */}
        <footer className="app-footer">
          Keep going!
        </footer>
      </main>
    </div>
  );
}

export default App;