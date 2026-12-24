import { useState } from "react";
import "./styles.css";
import { tareas as init } from "./components/tareas";
import { ListaTareas } from "./components/listaTareas";

export default function App() {
  const [tareas, setTareas] = useState(init);

  const toggle = (id) =>
    setTareas((p) =>
      p.map((t) => (t.id === id ? { ...t, completada: !t.completada } : t))
    );

  const del = (id) => {
    if (window.confirm("Eliminar?")) {
      setTareas((p) => p.filter((t) => t.id !== id));
    }
  };

  const total = tareas.length;
  const hechas = tareas.filter((t) => t.completada).length;

  return (
    <div className="app">
      <p>
        Total: {total} · Pendents: {total - hechas} · Completades: {hechas}
      </p>
      <ListaTareas tareas={tareas} onToggle={toggle} onDelete={del} />
    </div>
  );
}