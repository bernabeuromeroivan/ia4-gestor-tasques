import { useState, useEffect } from "react";

const PRIORITATS = ["baixa", "mitjana", "alta"];

export function FormularioTarea({ onSave, tareaEditando, onCancel }) {
  const [titol, setTitol] = useState("");
  const [descripcio, setDescripcio] = useState("");
  const [prioritat, setPrioritat] = useState("mitjana");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (tareaEditando) {
      setTitol(tareaEditando.titol);
      setDescripcio(tareaEditando.descripcio);
      setPrioritat(tareaEditando.prioritat);
    } else {
      setTitol("");
      setDescripcio("");
      setPrioritat("mitjana");
    }
    setErrors({});
  }, [tareaEditando]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};

    if (!titol.trim()) errs.titol = "El títol és obligatori.";
    if (!descripcio.trim()) errs.descripcio = "La descripció és obligatòria.";
    if (!PRIORITATS.includes(prioritat)) errs.prioritat = "Prioritat no vàlida.";

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    onSave({
      id: tareaEditando ? tareaEditando.id : Date.now(),
      titol: titol.trim(),
      descripcio: descripcio.trim(),
      prioritat,
      completada: tareaEditando ? tareaEditando.completada : false,
    });

    setTitol("");
    setDescripcio("");
    setPrioritat("mitjana");
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className="box" noValidate>
      <h2>{tareaEditando ? "Editar tasca" : "Nova tasca"}</h2>

      <div>
        <label htmlFor="titol">Títol</label>
        <input
          id="titol"
          value={titol}
          onChange={(e) => setTitol(e.target.value)}
          aria-invalid={!!errors.titol}
          aria-describedby={errors.titol ? "err-titol" : undefined}
        />
        {errors.titol && <small id="err-titol">{errors.titol}</small>}
      </div>

      <div>
        <label htmlFor="descripcio">Descripció</label>
        <textarea
          id="descripcio"
          value={descripcio}
          onChange={(e) => setDescripcio(e.target.value)}
          aria-invalid={!!errors.descripcio}
          aria-describedby={errors.descripcio ? "err-descripcio" : undefined}
        />
        {errors.descripcio && <small id="err-descripcio">{errors.descripcio}</small>}
      </div>

      <div>
        <label htmlFor="prioritat">Prioritat</label>
        <select
          id="prioritat"
          value={prioritat}
          onChange={(e) => setPrioritat(e.target.value)}
          aria-invalid={!!errors.prioritat}
          aria-describedby={errors.prioritat ? "err-prioritat" : undefined}
        >
          <option value="baixa">Baixa</option>
          <option value="mitjana">Mitjana</option>
          <option value="alta">Alta</option>
        </select>
        {errors.prioritat && <small id="err-prioritat">{errors.prioritat}</small>}
      </div>

      <button type="submit">
        {tareaEditando ? "Desar canvis" : "Afegir tasca"}
      </button>
      {tareaEditando && (
        <button type="button" onClick={onCancel}>
          Cancel·lar
        </button>
      )}
    </form>
  );
}