export default function TodoItem({ todo, onDelete, onStartEdit }) {
  return (
    <li className="todo-item">
      <span>{todo.content}</span>

      <div className="todo-actions">
        <button
          type="button"
          className="edit-button"
          onClick={onStartEdit}
        >
          Modifier
        </button>

        <button
          type="button"
          className="delete-button"
          onClick={onDelete}
        >
          Supprimer
        </button>
      </div>
    </li>
  );
}