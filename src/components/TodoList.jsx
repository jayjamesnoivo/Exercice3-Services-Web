import TodoItem from "./TodoItem";
import EditTodo from "./EditTodo";

export default function TodoList({
  todos,
  onDelete,
  onStartEdit,
  onSave,
  onCancel,
}) {
  return (
    <ul className="todo-list">
      {todos.map((todo) =>
        todo.edit ? (
          <EditTodo
            key={todo.id}
            todo={todo}
            onSave={(content) => onSave(todo.id, content)}
            onCancel={() => onCancel(todo.id)}
          />
        ) : (
          <TodoItem
            key={todo.id}
            todo={todo}
            onDelete={() => onDelete(todo.id)}
            onStartEdit={() => onStartEdit(todo.id)}
          />
        )
      )}
    </ul>
  );
}