# Constitución — Diario de Estudio

Principios innegociables. Toda especificación, plan y tarea debe cumplirlos.

1. **Simplicidad primero**: HTML, CSS y JavaScript puros. Sin dependencias externas, frameworks ni compilación. La aplicación debe funcionar directamente mediante `file://`.
2. **La especificación es la autoridad**: ninguna funcionalidad puede implementarse si no forma parte de la especificación activa.
3. **Separación de responsabilidades**: la lógica de negocio debe mantenerse separada de la interfaz. Siempre que sea posible, las funciones de negocio serán puras, no dependerán del DOM ni de `localStorage` y recibirán la fecha actual como parámetro.
4. **Tests como puerta de calidad**: utilizar exclusivamente el módulo de pruebas integrado de Node.js mediante `node --test`. No avanzar con pruebas fallidas.
5. **Los datos del usuario son sagrados**: preservar la compatibilidad con los registros existentes en `localStorage` y respetar las fechas locales.
6. **Consistencia lingüística**: el código debe utilizar inglés o mantener la convención existente. La interfaz y la documentación deben estar en español.
