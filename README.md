# Todo App

Aplicación de lista de tareas hecha con React y Vite. Continuación del ejercicio visto en clase.

## Funcionalidades

- Agregar tareas
- **Editar una tarea** (botón "Editar" o doble clic sobre el texto)
- **Completar una tarea** (marcando el checkbox)
- Eliminar tareas
- Filtrar por: todas, pendientes o completadas
- Limpiar todas las completadas de una vez
- Contador de tareas pendientes
- Las tareas se guardan en el navegador (localStorage), así que no se pierden al recargar

## Tecnologías

- React 18
- Vite
- CSS

## Instalación y uso

Requiere [Node.js](https://nodejs.org/) 18 o superior.

```bash
# Clonar el repositorio
git clone https://github.com/jesus-f-d/react-todo-app.git
cd react-todo-app

# Instalar dependencias
npm install

# Levantar el servidor de desarrollo
npm run dev
```

La app queda en `http://localhost:5173`.

Para la versión de producción:

```bash
npm run build
npm run preview
```

## Estructura

```
src/
├── components/
│   ├── TodoForm.jsx     Formulario para agregar tareas
│   ├── TodoList.jsx     Lista de tareas
│   ├── TodoItem.jsx     Tarea individual (editar / completar / eliminar)
│   └── TodoFilter.jsx   Filtros y contador
├── App.jsx              Lógica y estado principal
└── main.jsx             Punto de entrada
```
