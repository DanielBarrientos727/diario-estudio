---
description: SDD · Revisa o propone la constitución técnica del proyecto
agent: plan
---

Usa la skill `sdd`.

Revisa `docs/constitution.md` si existe y compárala con los principios del proyecto. Antes de proponer cambios, lee `AGENTS.md`, `MEMORY.md`, la documentación existente y el código del proyecto.

Contexto adicional: $ARGUMENTS

Responsabilidades:

1. Revisar la constitución existente.
2. Compararla con los principios innegociables del proyecto: simplicidad del stack, autoridad de la especificación, separación de responsabilidades, tests como puerta de calidad, protección de los datos del usuario y consistencia lingüística.
3. Crear o proponer su contenido si no existe o está incompleta.
4. Comprobar que respeta los seis principios y que no supera aproximadamente 15 líneas.
5. No introducir principios adicionales sin justificación explícita.

No implementes código ni modifiques archivos de la aplicación. Si debes crear o cambiar `docs/constitution.md`, presenta primero la propuesta y espera la aprobación explícita del usuario.
