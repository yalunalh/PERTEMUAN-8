import { useState } from "react";

function TodoForm({ onAddTodo }) {
  // State untuk menyimpan teks tugas yang diketik
  const [task, setTask] = useState("");

  const [error, setError] = useState("");

  // Fungsi untuk menangani pengiriman form
  const handleSubmit = (e) => {
    e.preventDefault();

    // Memeriksa apakah input kosong
    if (task.trim() === "") {
      setError("Tugas tidak boleh kosong!");
      return;
    }

    // Mengirim tugas ke App melalui props
    onAddTodo(task.trim());

    // Mengosongkan input setelah tugas ditambahkan
    setTask("");
    setError("");
  };

  // Mengatur perubahan teks pada input
  const handleChange = (e) => {
    setTask(e.target.value);

    // Menghilangkan pesan error ketika pengguna mulai mengetik
    if (e.target.value.trim() !== "") {
      setError("");
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <input
          type="text"
          placeholder="Tulis tugas baru..."
          value={task}
          onChange={handleChange}
        />

        {/* Menampilkan pesan jika input kosong */}
        {error && (
          <p className="error-message">{error}</p>
        )}
      </div>

      <button type="submit" className="add-button">
        + Tambah
      </button>
    </form>
  );
}

export default TodoForm;