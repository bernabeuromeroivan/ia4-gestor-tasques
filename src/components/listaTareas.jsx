import { Tarea } from "./tarea";

export function ListaTareas({ tareas }) {
  if (!tareas.length) return <p>No hi ha tasques per mostrar.</p>;
  return (
    <ul className="lista">
      {tareas.map((t) => <Tarea key={t.id} tarea={t} />)}
    </ul>
  );
}