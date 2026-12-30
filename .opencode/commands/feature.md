---
description: Planifica una nueva funcionalidad antes de tocar código
agent: plan
---

Funcionalidad solicitada: $ARGUMENTS

Trabaja únicamente como planificador. No modifiques archivos ni implementes nada sin aprobación explícita del usuario.

Antes de planificar:

1. Lee `AGENTS.md` con las herramientas de lectura disponibles.
2. Lee `MEMORY.md` con las herramientas de lectura disponibles. No asumas que una referencia como `@MEMORY.md` se expande automáticamente dentro de una plantilla de comando.
3. Revisa la arquitectura existente y los archivos relevantes del proyecto.
4. Identifica las restricciones, reglas de negocio y convenciones aplicables.

Elabora un plan de implementación sin escribir código que contenga:

- Objetivo de la funcionalidad.
- Explicación de cómo implementarla.
- Archivos que habría que crear o modificar.
- Dependencias con componentes existentes.
- Casos límite.
- Posibles ambigüedades y decisiones pendientes.
- Pruebas necesarias.
- Cambios documentales requeridos en `AGENTS.md` y `MEMORY.md`.

Regla fundamental: este comando solamente planifica. No puedes modificar archivos ni implementar nada sin aprobación explícita del usuario.
