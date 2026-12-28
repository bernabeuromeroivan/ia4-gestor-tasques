import { Tarea } from "./Tarea";

export function ListaTareas({ tareas, onToggle, onDelete, onEdit }) {
  if (!tareas.length) return <p>No hi ha tasques.</p>;
  return (
    <ul className="lista">
      {tareas.map((t) => (
        <Tarea
          key={t.id}
          tarea={t}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}