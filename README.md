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

# IA4 E03 - Formulari de tasca: alta i edició

He creat el formulari controlat per crear i editar tasques a la branca `ia4/e03-formulari` (sessió S8, per publicar `v0.3.0`).

## Què he fet
- He creat `FormularioTarea.jsx` amb camps controlats (`titol`, `descripcio`, `prioritat`), validació amb `trim` i atributs d'accessibilitat (`label`, `aria-invalid`, `aria-describedby`).
- He reutilitzat el formulari per editar mantenint l'ID original i generant un de nou en l'alta.
- En canviar de tasca o cancel·lar, `useEffect` reinicia camps i errors sense deixar dades residuals.

## Comprovacions
- He provat una alta vàlida i una d'invàlida (camps buits i només espais): surten els errors i no es desa fins que està bé.
- He provat editar una tasca i cancel·lar: no s'apliquen canvis.
- He provat obrir una altra tasca mentre hi havia errors i es netegen bé.