---
description: SDD · Valida la especificación RF por RF con pruebas y Chrome DevTools
agent: build
---

Usa la skill `sdd`. Realiza una validación integral de `specs/$1/spec.md` sin modificar archivos ni corregir problemas.

Debes:

1. Leer la especificación completa.
2. Recorrer cada requisito funcional `RF` uno por uno.
3. Ejecutar `node --test` y registrar el resultado.
4. Verificar los criterios de aceptación.
5. Abrir la aplicación mediante Chrome DevTools MCP.
6. Comprobar la interfaz a una resolución de 375 píxeles de ancho.
7. Inspeccionar la consola del navegador.
8. Identificar errores, advertencias relevantes y problemas visuales.
9. Contrastar los resultados con la especificación.

Presenta una tabla con estas columnas:

| Identificador | Resultado | Evidencia | Observaciones |
|---|---|---|---|

Donde `Resultado` debe ser exactamente uno de: `APROBADO`, `FALLIDO` o `NO VERIFICADO`.

No corrijas ningún problema detectado. La validación debe ser independiente de la implementación. Incluye al final una conclusión clara sobre si la especificación está cumplida.
