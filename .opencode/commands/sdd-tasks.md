---
description: SDD · Divide la especificación y el plan en tareas pequeñas y verificables
agent: plan
---

Usa la skill `sdd`.

Lee `specs/$1/spec.md` y `specs/$1/plan.md`. Genera `specs/$1/tasks.md` cumpliendo estas condiciones:

- Máximo 10 tareas.
- Identificadores consecutivos: `T-01`, `T-02`, etc.
- Casillas de verificación.
- Tareas pequeñas, verificables y con una sola responsabilidad principal.
- Ordenadas por dependencia.
- Cada tarea incluye objetivo, archivos implicados, dependencias, pruebas necesarias y criterio de aceptación.
- Cada tarea termina con una línea `Hecho cuando:` que describa una condición verificable.

No crees tareas innecesarias ni comiences a implementar. Si de la especificación o del plan surgen más de 10 tareas, propón dividir la funcionalidad antes de continuar.
