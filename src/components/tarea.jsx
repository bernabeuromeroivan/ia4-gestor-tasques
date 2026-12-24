export function Tarea({ tarea, onToggle }) {
  return (
    <li className={`tarea ${tarea.prioritat}`}>
      <strong>{tarea.titol}</strong>
      <div>Estat: {tarea.completada ? "hecha" : "pendiente"}</div>
      <button type="button" onClick={() => onToggle(tarea.id)}>
        {tarea.completada ? "Reobrir" : "Completar"}
      </button>
    </li>
  );
}