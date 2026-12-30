# MEMORY.md — Diario de Estudio

## Estado actual

- Aplicación v1.0 funcional en `index.html`, `styles.css` y `app.js`: registro de sesiones, historial ordenado de más reciente a más antigua, racha actual y persistencia en `localStorage` con la clave `diario-estudio-sesiones`.
- Las sesiones tienen la forma `{ fecha: "AAAA-MM-DD", tema: string, minutos: entero > 0 }` y se guardan de forma independiente.
- Las fechas se manejan en hora local con componentes locales y `setDate`; las sesiones futuras no incrementan la racha actual. Las reglas están en la skill `local-dates`.
- `specs/` está vacío: todavía no hay especificaciones ni funcionalidades SDD activas.
- `tests/` está vacío: todavía no hay pruebas automáticas; las pruebas se escribirán con el módulo integrado de Node.js mediante `node --test`.

## Infraestructura configurada

- `opencode.json`: esquema oficial, servidor MCP local `chrome-devtools` en `mcp.servers.chrome-devtools` y permiso de edición del agente integrado `plan` limitado a `docs/constitution.md` y `specs/**`.
- `.agents/skills/local-dates/SKILL.md`: reglas obligatorias y checklist para fechas locales, calendarios y rachas.
- `.agents/skills/sdd/SKILL.md`: flujo SDD, plantillas de `spec.md`, `plan.md` y `tasks.md`, notación EARS y regla de implementación tarea a tarea.
- `.opencode/commands/feature.md` y los nueve comandos `sdd-*.md`: planificación y fases SDD reutilizables.
- `.opencode/agents/coordinator.md` (primary), `planner.md`, `implementer.md` y `reviewer.md` (subagentes): responsabilidades y permisos explícitos.
- `docs/constitution.md`: seis principios innegociables del proyecto.
- `AGENTS.md`: arquitectura, modelo de datos, comandos, reglas, flujo SDD, agentes y verificación.

## Decisiones y restricciones

- Stack cerrado: HTML5, CSS3 y JavaScript puro; sin frameworks, dependencias externas, npm ni compilación. La aplicación funciona mediante `file://`.
- La especificación activa es la autoridad; ningún cambio de requisitos se implementa sin aprobación y sin actualizar antes `spec.md`.
- El coordinador exige aprobación explícita después de la spec, después de plan y tareas y antes de implementar.
- La lógica nueva debe ser pura, sin DOM ni `localStorage`, y recibir la fecha actual como parámetro.
- Los tests se ejecutan exclusivamente con `node --test`; no se avanza con pruebas fallidas.
- La interfaz y la documentación están en español; el código existente de `app.js` mantiene su convención en español.
- Los datos del usuario en `localStorage` son sagrados: no se debe romper la compatibilidad con el formato actual.
- En esta tarea de infraestructura no se modificaron `index.html`, `styles.css` ni `app.js`.

## Pendientes y próximos pasos

- Reiniciar OpenCode para que cargue `opencode.json`, los agentes, los comandos y las skills.
- Verificar que el servidor MCP `chrome-devtools` esté disponible.
- Crear la primera especificación con `/sdd-spec` cuando se solicite una nueva funcionalidad y añadir sus pruebas en `tests/`.
- No hay bloqueos ni validaciones de interfaz registradas todavía.
