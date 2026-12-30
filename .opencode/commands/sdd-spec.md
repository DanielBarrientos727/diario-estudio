---
description: SDD · Entrevista y genera la especificación de una funcionalidad
agent: plan
---

NO escribas código en ningún momento. Usa la skill `sdd`.

Funcionalidad solicitada: $1
Idea inicial y contexto: $ARGUMENTS

Antes de redactar la especificación:

1. Lee `docs/constitution.md`.
2. Consulta `MEMORY.md` con las herramientas de lectura disponibles.
3. Inspecciona la arquitectura y el código existentes.
4. Entrevista al usuario para comprender los requisitos: formula como máximo cinco preguntas, una cada vez, y espera su respuesta antes de continuar. No inventes requisitos ni asumas decisiones importantes sin fundamento.

Una vez aclarados los requisitos, crea `specs/$1/spec.md` con la plantilla de la skill `sdd`:

- Contexto, problema, objetivos, alcance y fuera de alcance.
- Requisitos funcionales con identificadores estables (`RF-001`, `RF-002`, ...) en notación EARS en español.
- Requisitos no funcionales con identificadores estables (`RNF-001`, ...).
- Reglas de negocio, casos límite, criterios de aceptación verificables, estrategia de pruebas y preguntas abiertas.

La especificación describe solo el QUÉ y el POR QUÉ. No comiences la implementación.
