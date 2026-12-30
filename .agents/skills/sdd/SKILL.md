---
name: sdd
description: Aplica Spec-Driven Development para desarrollar funcionalidades mediante constitución, especificaciones, clarificación, planificación, tareas, implementación y validación controladas.
---

# Spec-Driven Development (SDD)

## Cuándo utilizarla

Actívala cuando se trabaje en `docs/constitution.md`, en cualquier directorio dentro de `specs/`, en la planificación o implementación de funcionalidades, o en cambios sobre requisitos existentes.

## Flujo obligatorio

```text
Constitución → Spec → Clarificación → Plan → Tareas → Implementación → Validación → Cambio
```

Cada fase debe respetar la anterior. No se puede implementar directamente una idea sin especificación.

Reglas generales:

- La especificación es la autoridad. Si falta una decisión, se para y se pregunta.
- Cada funcionalidad vive en su carpeta: `specs/NNN-nombre/` con `spec.md`, `plan.md` y `tasks.md`.
- No se pasa a la siguiente fase sin la aprobación explícita que corresponda.
- Un cambio de requisitos se hace primero en `spec.md`, después en `plan.md` y `tasks.md`, y solo al final en el código.
- La lógica de negocio nueva debe ser pura, sin DOM ni `localStorage`, y recibir la fecha actual como parámetro.
- Las pruebas se ejecutan con `node --test`, sin instalar dependencias.

## A. Plantilla de `spec.md`

La especificación describe el QUÉ y el POR QUÉ, nunca la arquitectura ni los archivos.

```markdown
# Spec NNN — <Nombre de la funcionalidad>

Estado: borrador | aprobada | implementada

## 1. Nombre y descripción
<Resumen breve de la funcionalidad.>

## 2. Contexto y problema
<Qué problema resuelve y por qué merece la pena.>

## 3. Objetivos
- <Objetivo verificable.>

## 4. Alcance
<Qué incluye esta iteración.>

## 5. Fuera de alcance
<Qué no se hará en esta iteración.>

## 6. Requisitos funcionales (RF)
- RF-001: CUANDO <evento>, EL SISTEMA <respuesta verificable>.
- RF-002: SI <condición>, ENTONCES EL SISTEMA <respuesta verificable>.
- RF-003: MIENTRAS <estado>, EL SISTEMA <respuesta verificable>.
- RF-004: DONDE <contexto>, EL SISTEMA <comportamiento verificable>.

## 7. Requisitos no funcionales (RNF)
- RNF-001: <Requisito verificable.>
- RNF-002: <Requisito verificable.>

## 8. Reglas de negocio
- <Regla que condiciona el comportamiento.>

## 9. Casos límite
- <Vacío, duplicado, dato corrupto, cambio de fecha, límite, etc.>

## 10. Criterios de aceptación
- CA-001: <Condición observable y verificable.>

## 11. Estrategia de pruebas
- <Qué se prueba con `node --test` y qué se verifica manualmente en la interfaz.>

## 12. Preguntas abiertas
- [NECESITA ACLARACIÓN] <Pregunta pendiente.>
```

### Notación EARS en español

- `CUANDO ...`: comportamiento desencadenado por un evento.
- `SI ... ENTONCES ...`: comportamiento condicionado.
- `MIENTRAS ...`: comportamiento que se mantiene durante un estado.
- `DONDE ...`: contexto en el que se aplica un requisito.

Cada requisito debe expresar un comportamiento verificable y sin ambigüedades innecesarias. Los identificadores `RF-001`, `RF-002`, `RNF-001`, etc. son estables y no se reutilizan.

## B. Plantilla de `plan.md`

El plan explica cómo se cubrirán los requisitos, sin implementación prematura.

```markdown
# Plan NNN — <Nombre de la funcionalidad>

## 1. Objetivo técnico
<Qué se va a construir y qué RF cubre.>

## 2. Arquitectura propuesta
<Componentes, funciones puras y flujo de datos.>

## 3. Archivos que se crearán o modificarán
- `<ruta>`: <cambio previsto.>

## 4. Responsabilidades de cada archivo
- `<ruta>`: <responsabilidad.>

## 5. Estrategia de implementación
<Orden de trabajo y relación con los RF.>

## 6. Estrategia de pruebas
<Qué pruebas con `node --test`, casos y datos de entrada.>

## 7. Riesgos técnicos
- <Riesgo y mitigación.>

## 8. Compatibilidad con datos existentes
<Impacto en `localStorage` y en el formato `{ fecha, tema, minutos }`.>

## 9. Criterios de finalización
- <Condición verificable para considerar la funcionalidad terminada.>
```

## C. Plantilla de `tasks.md`

Las tareas deben ser pequeñas, verificables y ordenadas por dependencia.

- Identificadores consecutivos: `T-01`, `T-02`, etc.
- Casillas de verificación.
- Una sola responsabilidad principal por tarea.
- Máximo 10 tareas; si hacen falta más, proponer dividir la especificación.
- Cada tarea incluye objetivo, archivos implicados, dependencias, pruebas necesarias y criterio de aceptación.
- Cada tarea termina con una línea `Hecho cuando:` con una condición verificable.

```markdown
# Tareas NNN — <Nombre de la funcionalidad>

- [ ] **T-01 — <Título breve>.**
  - Objetivo: <Qué debe conseguirse.>
  - RF: RF-001
  - Archivos: `<ruta>`
  - Dependencias: Ninguna
  - Pruebas: <Prueba o verificación necesaria.>
  - Criterio de aceptación: <Resultado esperado.>
  - Hecho cuando: <Condición verificable.>

- [ ] **T-02 — <Título breve>.**
  - Objetivo: <Qué debe conseguirse.>
  - RF: RF-002
  - Archivos: `<ruta>`
  - Dependencias: T-01
  - Pruebas: <Prueba o verificación necesaria.>
  - Criterio de aceptación: <Resultado esperado.>
  - Hecho cuando: <Condición verificable.>
```

## D. Regla de implementación

Se implementa una sola tarea a la vez:

1. Leer la especificación.
2. Leer el plan.
3. Identificar la tarea seleccionada.
4. Escribir primero las pruebas.
5. Ejecutar las pruebas y comprobar el fallo esperado.
6. Implementar únicamente la tarea.
7. Ejecutar nuevamente `node --test`.
8. Revisar los cambios con Git.
9. Marcar la tarea como completada solamente si cumple sus criterios.
10. Detenerse y reportar el resultado.

No se permite pasar automáticamente a la siguiente tarea. Si no existen pruebas o la especificación es insuficiente, debe señalarse el problema en lugar de fingir una validación satisfactoria.

## E. Validación

La validación recorre cada RF de la especificación, indica qué prueba lo cubre y su resultado, ejecuta `node --test`, comprueba los criterios de aceptación y verifica la interfaz con Chrome DevTools MCP a 375 píxeles de ancho, incluida la consola del navegador. No se corrige ningún problema durante la validación.
