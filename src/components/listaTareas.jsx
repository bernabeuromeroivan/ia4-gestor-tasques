import { Tarea } from "./tarea";

export function ListaTareas({ tareas, onToggle }) {
  if (!tareas.length) return <p>No hi ha tasques.</p>;
  return tareas.map((t) => <Tarea key={t.id} tarea={t} onToggle={onToggle} />);
}