import { useState } from "react";
import TodoList from "./components/TodoList";
import "./App.css";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [content, setContent] = useState("");

  function addTodo(event) {
    event.preventDefault();

    const text = content.trim();

    if (!text) return;

    const newTodo = {
      id: crypto.randomUUID(),
      content: text,
      done: false,
      edit: false,
    };

    setTodos((previousTodos) => [...previousTodos, newTodo]);
    setContent("");
  }

  function deleteTodo(id) {
    setTodos((previousTodos) =>
      previousTodos.filter((todo) => todo.id !== id)
    );
  }

  function startEditTodo(id) {
    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id ? { ...todo, edit: true } : todo
      )
    );
  }

  function cancelEditTodo(id) {
    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id ? { ...todo, edit: false } : todo
      )
    );
  }

  function saveTodo(id, content) {
    const text = content.trim();

    if (!text) return;

    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id
          ? { ...todo, content: text, edit: false }
          : todo
      )
    );
  }

  return (
    <main className="app">
      <h1>Ma liste de tâches</h1>

      <form className="add-form" onSubmit={addTodo}>
        <label htmlFor="new-todo">Nouvelle tâche</label>

        <input
          id="new-todo"
          type="text"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Ajouter une tâche..."
        />

        <button type="submit" className="add-button">
          Ajouter
        </button>
      </form>

      <TodoList
        todos={todos}
        onDelete={deleteTodo}
        onStartEdit={startEditTodo}
        onSave={saveTodo}
        onCancel={cancelEditTodo}
      />
    </main>
  );
}