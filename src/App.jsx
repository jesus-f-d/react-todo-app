import { useEffect, useState } from 'react'
import TodoForm from './components/TodoForm.jsx'
import TodoList from './components/TodoList.jsx'
import TodoFilter from './components/TodoFilter.jsx'

const STORAGE_KEY = 'todos'

export default function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  function addTodo(text) {
    const nuevo = {
      id: Date.now(),
      text,
      completed: false,
    }
    setTodos((prev) => [nuevo, ...prev])
  }

  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    )
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  function editTodo(id, text) {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, text } : t)))
  }

  function clearCompleted() {
    setTodos((prev) => prev.filter((t) => !t.completed))
  }

  const visibles = todos.filter((t) => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  const pendientes = todos.filter((t) => !t.completed).length

  return (
    <div className="app">
      <header className="header">
        <img src="/check.svg" alt="" width="40" height="40" />
        <h1>Lista de Tareas</h1>
      </header>

      <TodoForm onAdd={addTodo} />

      {todos.length > 0 && (
        <TodoFilter
          current={filter}
          onChange={setFilter}
          pending={pendientes}
          onClearCompleted={clearCompleted}
        />
      )}

      <TodoList
        todos={visibles}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />

      <footer className="footer">
        Doble clic en una tarea para editarla rápido.
      </footer>
    </div>
  )
}
