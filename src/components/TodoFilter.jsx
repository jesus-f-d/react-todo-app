const filters = [
  { key: 'all', label: 'Todas' },
  { key: 'active', label: 'Pendientes' },
  { key: 'completed', label: 'Completadas' },
]

export default function TodoFilter({ current, onChange, pending, onClearCompleted }) {
  return (
    <div className="todo-filter">
      <span className="count">{pending} pendiente(s)</span>

      <div className="filter-buttons">
        {filters.map((f) => (
          <button
            key={f.key}
            className={current === f.key ? 'active' : ''}
            onClick={() => onChange(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <button className="clear" onClick={onClearCompleted}>
        Limpiar completadas
      </button>
    </div>
  )
}
