import "./styles.css";
import { tareas } from "./components/tareas";
import { ListaTareas } from "./components/listaTareas";

export default function App() {
  const total = tareas.length;
  const completades = tareas.filter((t) => t.completada).length;
  const pendents = total - completades;

  return (
    <div className="app">
      <h1>IA4 - Gestor de Tasques</h1>
      <div className="layout">
        <div className="box">
          <h2>Resum</h2>
          <p>Total: {total} · Pendents: {pendents} · Completades: {completades}</p>
        </div>
        <div className="box">
          <h2>Llistat de tasques</h2>
          <ListaTareas tareas={tareas} />
        </div>
      </div>
    </div>
  );
}