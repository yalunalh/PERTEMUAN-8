function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className="todo-item">
      <div className="task-content">
        {/* Checkbox untuk mengubah status tugas */}
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />

        {/* Teks tugas dicoret jika sudah selesai */}
        <span className={todo.completed ? "completed" : ""}>
          {todo.text}
        </span>
      </div>

      {/* Tombol untuk menghapus tugas */}
      <button
        className="delete-button"
        onClick={() => onDelete(todo.id)}
        aria-label={`Hapus tugas ${todo.text}`}
      >
        Hapus
      </button>
    </div>
  );
}

export default TodoItem;