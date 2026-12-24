export function Tarea({ tarea, onToggle, onDelete }) {
  return (
    <li className={`tarea ${tarea.prioritat}`}>
      <strong>{tarea.titol}</strong>
      <div>Estat: {tarea.completada ? "hecha" : "pendiente"}</div>
      <button type="button" onClick={() => onToggle(tarea.id)}>
        {tarea.completada ? "Reobrir" : "Completar"}
      </button>
      <button type="button" onClick={() => onDelete(tarea.id)}>
        Eliminar
      </button>
    </li>
  );
}