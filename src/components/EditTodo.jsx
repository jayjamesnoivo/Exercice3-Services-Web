import { useState } from "react";

export default function EditTodo({ todo, onSave, onCancel }) {
  const [draft, setDraft] = useState(todo.content);
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const text = draft.trim();

    if (!text) {
      setError("Le texte de la tâche ne peut pas être vide.");
      return;
    }

    onSave(text);
  }

  return (
    <li className="todo-item">
      <form className="edit-form" onSubmit={handleSubmit}>
        <label htmlFor={`edit-${todo.id}`}>
          Modifier la tâche
        </label>

        <input
          id={`edit-${todo.id}`}
          type="text"
          value={draft}
          onChange={(event) => {
            setDraft(event.target.value);
            setError("");
          }}
        />

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <div className="todo-actions">
          <button type="submit" className="save-button">
            Enregistrer
          </button>

          <button
            type="button"
            className="cancel-button"
            onClick={onCancel}
          >
            Annuler
          </button>
        </div>
      </form>
    </li>
  );
}