import { useState } from "react";
import "./styles.css";
import { tareas as tareasIniciales } from "./components/tareas";
import { ListaTareas } from "./components/listaTareas";

export default function App() {
  const [tareas, setTareas] = useState(tareasIniciales);

  function handleToggle(id) {
    setTareas((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completada: !t.completada } : t
      )
    );
  }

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
          <ListaTareas tareas={tareas} onToggle={handleToggle} />
        </div>
      </div>
    </div>
  );
}