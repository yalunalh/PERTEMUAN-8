import TodoItem from "./TodoItem";

function TodoList({ todos, onToggle, onDelete }) {
  return (
    <div className="todo-list">
      {/* Conditional rendering untuk memeriksa daftar tugas */}
      {todos.length === 0 ? (
        <div className="empty-state">
          <p>Belum ada tugas</p>
        </div>
      ) : (
        // Menggunakan map untuk menampilkan setiap tugas
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
}

export default TodoList;