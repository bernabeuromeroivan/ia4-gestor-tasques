import { useState } from "react";
import "./styles.css";
import { tareas as init } from "./components/tareas";
import { ListaTareas } from "./components/listaTareas";
import { FormularioTarea } from "./components/formularioTarea";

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

  const addTarea = (nueva) => setTareas((p) => [...p, nueva]);

  const total = tareas.length;
  const hechas = tareas.filter((t) => t.completada).length;

  return (
    <div className="app">
      <p>
        Total: {total} · Pendents: {total - hechas} · Completades: {hechas}
      </p>
      <div className="layout">
        <FormularioTarea onSave={addTarea} />
        <div className="box">
          <h2>Llistat de tasques</h2>
          <ListaTareas tareas={tareas} onToggle={toggle} onDelete={del} />
        </div>
      </div>
    </div>
  );
}