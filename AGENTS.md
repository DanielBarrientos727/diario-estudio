# AGENTS.md — Diario de Estudio

## Proyecto

Aplicación web estática y personal para registrar sesiones de estudio, consultar el historial y mantener la racha actual de días consecutivos de aprendizaje.

- `index.html`: estructura semántica, formulario, racha e historial.
- `styles.css`: presentación visual y diseño adaptable.
- `app.js`: validaciones, eventos, cálculos de fechas y rachas, DOM y persistencia.

Usa exclusivamente HTML5, CSS3 y JavaScript puro. No hay frameworks, dependencias externas, gestores de paquetes ni procesos de compilación. La aplicación debe funcionar abriendo `index.html` directamente mediante `file://`.

## Modelo de datos

Los registros se guardan en `localStorage` con la clave `diario-estudio-sesiones` como un array JSON de sesiones independientes:

```javascript
{
  fecha: "AAAA-MM-DD",
  tema: "Tema estudiado",
  minutos: 60
}
```

- `fecha` es una fecha de calendario local en formato `AAAA-MM-DD`.
- `tema` es texto no vacío.
- `minutos` es un entero mayor que cero.
- Cada envío válido crea una sesión nueva; las sesiones existentes no se agrupan ni se sobrescriben.
- Los datos deben seguir siendo compatibles con los registros ya guardados.

Las fechas se calculan siempre en hora local. No se usa UTC, `toISOString()` ni `new Date("AAAA-MM-DD")` para interpretar fechas de calendario. Consulta la skill `local-dates`.

## Comandos

- Pruebas de lógica: `node --test` (módulo de pruebas integrado de Node.js, sin instalar dependencias).
- Abrir la aplicación: abrir `index.html` en el navegador o ejecutar `xdg-open index.html`.
- Verificación de interfaz: usar el MCP de Chrome DevTools para abrir `index.html`, probar la funcionalidad, revisar la consola y comprobar la vista móvil a 375 píxeles de ancho.

## Reglas

- Lee `docs/constitution.md` y la especificación activa (`specs/NNN-*/`) antes de tocar código.
- No implementes nada que no esté en la especificación activa. Si falta una decisión, para y pregunta.
- Mantén la lógica de negocio separada del DOM y de `localStorage`. Siempre que sea posible, las funciones de negocio serán puras y recibirán la fecha actual como parámetro.
- Escribe primero las pruebas y ejecuta `node --test`. No avances con pruebas en rojo.
- Conserva la compatibilidad con los registros existentes en `localStorage` y respeta las fechas locales.
- No añadas dependencias externas, frameworks, librerías de estilos ni herramientas de compilación.
- La interfaz y la documentación están en español. Mantén la convención existente del código.
- No modifiques los archivos protegidos de una tarea si sus instrucciones lo prohíben.

## Flujo SDD

Flujo obligatorio: Constitución → Spec → Clarificación → Plan → Tareas → Implementación → Validación → Cambio.

Skills disponibles:

- `local-dates`: reglas de fechas locales, calendarios y rachas.
- `sdd`: plantillas, flujo Spec-Driven Development y regla de implementación tarea a tarea.

Comandos disponibles:

- `/feature`: planifica una funcionalidad antes de tocar código.
- `/sdd-constitution`: revisa o propone la constitución.
- `/sdd-spec`: entrevista y crea `specs/NNN-nombre/spec.md`.
- `/sdd-clarify`: revisión QA de la especificación.
- `/sdd-plan`: crea `specs/NNN-nombre/plan.md`.
- `/sdd-tasks`: crea `specs/NNN-nombre/tasks.md`.
- `/sdd-implement`: implementa una única tarea aprobada.
- `/sdd-validate`: valida la especificación RF por RF.
- `/sdd-change`: gestiona cambios de requisitos desde la especificación.
- `/sdd-status`: muestra la fase actual y el siguiente paso.

Agentes disponibles:

- `coordinator` (primary): coordina el flujo SDD, delega en los subagentes y solicita aprobaciones. No edita archivos ni ejecuta shell.
- `planner` (subagent): redacta especificaciones, planes y tareas. Solo escribe en `docs/constitution.md` y `specs/**`.
- `implementer` (subagent): implementa una única tarea aprobada con pruebas primero. Puede editar código, pruebas, tareas, `AGENTS.md` y `MEMORY.md`, y ejecutar `node --test` y consultas Git de solo lectura.
- `reviewer` (subagent): revisa especificaciones y valida implementaciones sin modificar archivos. Puede ejecutar `node --test` y consultas Git de solo lectura.

Aprobaciones obligatorias del coordinador: después de la especificación, después del plan y las tareas, y antes de comenzar cualquier implementación. La aprobación de una fase no implica la de las siguientes.

## Verificación

- Estado actual: no hay pruebas automáticas en `tests/`; toda funcionalidad nueva debe añadir sus pruebas y ejecutarse con `node --test`.
- Lógica: `node --test`.
- Interfaz: Chrome DevTools MCP sobre `index.html`, revisión de consola y comprobación a 375 píxeles de ancho.
- No avances si alguna prueba o validación falla.
