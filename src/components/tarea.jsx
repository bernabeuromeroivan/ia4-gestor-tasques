export function Tarea({ tarea }) {
  return (
    <li className={`tarea ${tarea.prioritat}`}>
      <strong>{tarea.titol}</strong>
      <div>Prioritat: {tarea.prioritat}</div>
      <div>Estat: {tarea.completada ? "hecha" : "pendiente"}</div>
    </li>
  );
}