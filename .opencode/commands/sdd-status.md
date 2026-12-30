---
description: SDD · Muestra la fase actual y el siguiente paso de una funcionalidad
agent: plan
---

Usa la skill `sdd`.

Funcionalidad consultada (opcional): $ARGUMENTS

Consulta la documentación SDD disponible en `specs/`, `docs/constitution.md`, `AGENTS.md` y `MEMORY.md`. Si no se indica una funcionalidad, localiza la especificación activa en `specs/`; si hay varias, indícalo y pide al usuario que elija.

Presenta de forma concisa:

- Fase actual.
- Funcionalidad activa.
- Estado de la especificación.
- Estado del plan.
- Tareas completadas.
- Tareas pendientes.
- Última validación conocida.
- Bloqueos existentes.
- Próximo paso recomendado.

Indica el siguiente comando `/sdd-*` que corresponde ejecutar.

No inventes estados ni marques tareas como completadas sin evidencia documental. Si falta un documento o un dato, indica que no existe evidencia o que está pendiente. No modifiques ningún archivo.
