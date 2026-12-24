import { Tarea } from "./tarea";

export function ListaTareas({ tareas, onToggle, onDelete }) {
  if (!tareas.length) return <p>No hi ha tasques.</p>;
  return (
    <ul className="lista">
      {tareas.map((t) => (
        <Tarea
          key={t.id}
          tarea={t}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}