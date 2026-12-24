# IA4 E01 - Llistat i components de tasques

He fet la primera versió del gestor de tasques a la branca `ia4/e01-llistat` (sessió S7, per publicar `v0.1.0`).

## Què he fet
- He creat `src/components/tareas.js` amb dades inicials (`id`, `titol`, `descripcio`, `prioritat`, `completada`).
- He separat la vista en `App.jsx`, `listaTareas.jsx` i `tarea.jsx` passant dades per `props`, fent servir `key={tarea.id}` i calculant el resum (`total`, `pendents`, `completades`) directament de l'array.
- He afegit el missatge d'estat buit i els estils a `src/styles.css`.

## Comprovacions
- He obert l'app en local i es veuen les 3 tasques amb el resum correcte.
- Sense errors ni avisos de `key` a la consola.
- He provat passant un array buit i surt el missatge de sense tasques.

# IA4 E02 - Accions i actualització de l’estat

He afegit les accions de completar/reobrir i eliminar a la branca `ia4/e02-accions` (sessió S7, per publicar `v0.2.0`).

## Què he fet
- He passat les tasques a `useState` dins d'`App.jsx`.
- `tarea.jsx` comunica `onToggle(id)` i `onDelete(id)` mitjançant callbacks.
- He fet servir actualitzacions funcionals amb `map` i `filter` sense mutacions i confirmació amb `window.confirm` abans d'eliminar.
- El resum (`total`, `pendents`, `completades`) es recalcula en cada render.

## Comprovacions
- He provat completar i reobrir una tasca i el resum s'actualitza bé.
- He provat eliminar: si cancel·lo no passa res, i si confirmo s'esborra i baixa el total.
- Funciona amb teclat (`Tab` + `Enter`/`Espai`).