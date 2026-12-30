---
description: SDD · Implementa una única tarea aprobada, con pruebas primero
agent: build
---

Usa la skill `sdd`. Implementa exclusivamente la tarea `$2` de `specs/$1/tasks.md`.

Proceso obligatorio:

1. Lee `docs/constitution.md`, `specs/$1/spec.md`, `specs/$1/plan.md`, `specs/$1/tasks.md`, `AGENTS.md` y `MEMORY.md`.
2. Verifica que las dependencias de la tarea estén completas.
3. Escribe primero las pruebas necesarias y comprueba que fallan como se espera.
4. Implementa únicamente la solución mínima para esa tarea.
5. Ejecuta `node --test` y comprueba que todas las pruebas pasan.
6. Revisa los cambios con `git status --short` y `git diff`.
7. Comprueba los criterios de aceptación y la línea `Hecho cuando:` de la tarea.
8. Marca la tarea como completada en `specs/$1/tasks.md` únicamente después de verificarla.
9. Si es la última tarea de la funcionalidad, actualiza `MEMORY.md` con un resumen de los cambios duraderos.
10. Detente y reporta el resultado.

Reglas:

- No implementes nada fuera de la tarea seleccionada.
- No continúes automáticamente con la siguiente tarea.
- Si una prueba falla, no existen pruebas suficientes o la especificación es insuficiente, detente, explica el problema y no marques la tarea como completada.
- Si hay cambios visuales, verifícalos con Chrome DevTools MCP, incluida la vista móvil de 375 píxeles.

Al terminar, informa de la tarea completada, los RF que cubre, los archivos modificados y el resultado de `node --test`.
