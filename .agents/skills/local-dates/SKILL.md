---
name: local-dates
description: Aplica reglas seguras para manejar fechas locales, días, semanas, calendarios y rachas consecutivas en JavaScript, evitando conversiones UTC y errores de zona horaria.
---

# Fechas locales en Diario de Estudio

Actívala en cualquier tarea que implique fechas, días consecutivos, semanas, meses, años, intervalos de tiempo o rachas de actividad.

## Reglas obligatorias

1. Utiliza siempre el formato `AAAA-MM-DD` para representar fechas de calendario.
2. Obtén la fecha local actual usando `getFullYear()`, `getMonth() + 1` y `getDate()`.
3. Construye fechas de calendario mediante `new Date(año, mes - 1, día)`.
4. Prohíbe `toISOString()` para generar fechas locales.
5. Prohíbe `new Date("AAAA-MM-DD")` para interpretar fechas de calendario.
6. Prohíbe los cálculos de días mediante sumas o restas de `86400000` milisegundos.
7. Para avanzar o retroceder días, utiliza `setDate(getDate() ± n)`.
8. Compara fechas de calendario y no marcas de tiempo cuando la lógica requiera comparar días.
9. Normaliza las fechas antes de realizar cálculos de rachas.
10. No permitas que las sesiones futuras incrementen una racha actual.

## Checklist de verificación

- [ ] Cambio de día a medianoche.
- [ ] Cambio de mes.
- [ ] Cambio de año.
- [ ] Años bisiestos.
- [ ] Cambio de horario de verano cuando corresponda.
- [ ] Fechas anteriores.
- [ ] Fechas futuras.
- [ ] Días duplicados con varias sesiones.
- [ ] Rachas interrumpidas.
- [ ] Rachas que permanecen vigentes durante el día actual.

Al terminar una tarea, indica qué puntos del checklist se han comprobado y cómo.
