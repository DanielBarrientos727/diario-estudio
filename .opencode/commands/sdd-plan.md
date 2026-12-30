---
description: SDD · Genera el plan técnico de una especificación
agent: plan
---

Usa la skill `sdd`.

Lee con las herramientas de lectura disponibles:

- `docs/constitution.md`.
- `specs/$1/spec.md`.
- `AGENTS.md`.
- `MEMORY.md`.

Genera `specs/$1/plan.md` con:

1. Objetivo técnico.
2. Arquitectura propuesta.
3. Archivos que se crearán o modificarán.
4. Responsabilidades de cada archivo.
5. Estrategia de implementación.
6. Estrategia de pruebas con `node --test`.
7. Riesgos técnicos.
8. Compatibilidad con los datos existentes en `localStorage`.
9. Criterios de finalización.

Explica cómo se implementarán los requisitos y qué archivos se modificarán. No escribas código ni comiences la implementación. Si la especificación no está aprobada o tiene preguntas abiertas sin resolver, detente y avisa al usuario.
