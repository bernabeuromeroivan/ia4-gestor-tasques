import { useState } from "react";
import "./styles.css";
import { tareas as init } from "./components/tareas";
import { ListaTareas } from "./components/listaTareas";
import { FormularioTarea } from "./components/formularioTarea";

export default function App() {
  const [tareas, setTareas] = useState(init);
  const [tareaEditando, setTareaEditando] = useState(null);

  const toggle = (id) =>
    setTareas((p) =>
      p.map((t) => (t.id === id ? { ...t, completada: !t.completada } : t))
    );

  const del = (id) => {
    if (window.confirm("Eliminar?")) {
      setTareas((p) => p.filter((t) => t.id !== id));
      if (tareaEditando?.id === id) setTareaEditando(null);
    }
  };

  const saveTarea = (tarea) => {
    if (tareaEditando) {
      setTareas((p) => p.map((t) => (t.id === tarea.id ? tarea : t)));
      setTareaEditando(null);
    } else {
      setTareas((p) => [...p, tarea]);
    }
  };

  const total = tareas.length;
  const hechas = tareas.filter((t) => t.completada).length;

  return (
    <div className="app">
      <p>
        Total: {total} · Pendents: {total - hechas} · Completades: {hechas}
      </p>
      <div className="layout">
        <FormularioTarea
          onSave={saveTarea}
          tareaEditando={tareaEditando}
          onCancel={() => setTareaEditando(null)}
        />
        <div className="box">
          <h2>Llistat de tasques</h2>
          <ListaTareas
            tareas={tareas}
            onToggle={toggle}
            onDelete={del}
            onEdit={setTareaEditando}
          />
        </div>
      </div>
    </div>
  );
}