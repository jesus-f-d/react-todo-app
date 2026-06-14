import { useState } from 'react'

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(todo.text)

  function saveEdit() {
    const value = draft.trim()
    if (!value) {
      // Si queda vacio, cancelamos la edicion sin cambios
      setDraft(todo.text)
      setEditing(false)
      return
    }
    onEdit(todo.id, value)
    setEditing(false)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') saveEdit()
    if (e.key === 'Escape') {
      setDraft(todo.text)
      setEditing(false)
    }
  }

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        title="Completar tarea"
      />

      {editing ? (
        <input
          className="edit-input"
          type="text"
          value={draft}
          autoFocus
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={saveEdit}
        />
      ) : (
        <span className="todo-text" onDoubleClick={() => setEditing(true)}>
          {todo.text}
        </span>
      )}

      <div className="actions">
        {editing ? (
          <button className="save" onClick={saveEdit}>
            Guardar
          </button>
        ) : (
          <button className="edit" onClick={() => setEditing(true)}>
            Editar
          </button>
        )}
        <button className="delete" onClick={() => onDelete(todo.id)}>
          Eliminar
        </button>
      </div>
    </li>
  )
}
