---
description: SDD · Revisa la especificación como QA (solo detecta, no modifica)
agent: plan
---

Usa la skill `sdd`.

Revisa `specs/$1/spec.md` como si fueras un QA muy profesional. Busca exclusivamente:

1. Ambigüedades.
2. Contradicciones.
3. Requisitos incompletos.
4. Casos límite no contemplados.
5. Criterios de aceptación no verificables.
6. Conflictos con `docs/constitution.md`.
7. Posibles incompatibilidades con la arquitectura existente.

No modifiques código ni reescribas automáticamente la especificación. Presenta hallazgos concretos y las preguntas necesarias para resolverlos. Si no encuentras problemas, indícalo expresamente.
