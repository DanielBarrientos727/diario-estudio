---
description: SDD · Gestiona un cambio de requisitos empezando por la especificación
agent: plan
---

Usa la skill `sdd`.

Funcionalidad: $1
Cambio solicitado: $2
Argumentos completos: $ARGUMENTS

Gestiona la modificación de requisitos existentes siguiendo este flujo obligatorio:

1. Lee la especificación actual `specs/$1/spec.md`.
2. Analiza el impacto del cambio.
3. Actualiza primero `specs/$1/spec.md`.
4. Muestra el diff de la especificación.
5. Explica los requisitos afectados.
6. Solicita aprobación explícita al usuario.

NO modifiques `plan.md`, `tasks.md` ni archivos de código antes de recibir la aprobación explícita del usuario. Nunca implementes directamente una modificación que todavía no haya sido aprobada como requisito.

Después de la aprobación, actualiza los documentos dependientes (`plan.md`, `tasks.md` y documentación afectada) y presenta los cambios necesarios. No comiences la implementación sin la aprobación correspondiente.
