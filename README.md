# Diario de Estudio

Aplicación web estática para registrar sesiones de estudio, consultar el historial de actividad y realizar un seguimiento de los días consecutivos de aprendizaje.

Desarrollada con **HTML, CSS y JavaScript puro**, sin frameworks ni dependencias externas. Este proyecto forma parte de la práctica del **Curso de Desarrollo con IA: El Nuevo Programador**, de BIG school y MoureDev.

## Características

- **Registro de sesiones:** permite guardar la fecha, el tema estudiado y la duración de cada sesión en minutos. La fecha es editable para registrar actividades de días anteriores y, por defecto, corresponde al día actual.
- **Seguimiento de rachas:** calcula la racha actual de días consecutivos de estudio y la mejor racha histórica. Si todavía no has estudiado hoy, pero sí lo hiciste ayer, la racha actual se mantiene.
- **Historial de actividad:** muestra las sesiones registradas, ordenadas cronológicamente desde la más reciente hasta la más antigua.
- **Almacenamiento local:** conserva los registros en el navegador mediante `localStorage`, utilizando la clave `diario-estudio-sesiones`.
- **Gestión de fechas locales:** realiza los cálculos de fechas según la hora local del usuario, evitando conversiones innecesarias a UTC y el uso de `toISOString()`.
- **Sin dependencias externas:** funciona directamente desde `index.html`, sin necesidad de instalar paquetes, configurar un servidor o ejecutar un proceso de compilación.

## Tecnologías

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura de la aplicación. |
| CSS3 | Estilos y presentación visual. |
| JavaScript | Lógica, cálculos de rachas y gestión de registros. |
| localStorage | Persistencia de datos en el navegador. |

## Requisitos y ejecución

No requiere instalación de dependencias, configuración de entorno ni compilación.

### 1. Clonar el repositorio

```bash
git clone https://github.com/Orisono728/diario-estudio.git
```

### 2. Entrar al directorio

```bash
cd diario-estudio
```

### 3. Ejecutar la aplicación

Abre el archivo `index.html` directamente en tu navegador web. También puedes hacerlo desde una terminal en Linux:

```bash
xdg-open index.html
```

¡Listo! La aplicación estará disponible en el navegador.

## Almacenamiento de datos

Los registros se almacenan localmente mediante `localStorage`. Esto significa que:

- Los datos permanecen guardados en el navegador entre sesiones.
- No se necesita una cuenta ni conexión con un servidor.
- Los registros no se sincronizan automáticamente entre dispositivos o navegadores.
- Si se eliminan los datos locales del navegador, los registros almacenados pueden perderse.

## Alcance del proyecto

Este proyecto busca aplicar fundamentos de desarrollo web mediante una herramienta sencilla y funcional. Su implementación permite practicar la manipulación del DOM, el manejo de fechas, la validación de formularios, el almacenamiento local y la construcción de lógica para el seguimiento de hábitos.

## Autor

**Orisono728**

Desarrollado como proyecto práctico del Curso de Desarrollo con IA: El Nuevo Programador — BIG school / MoureDev.

---

**Repositorio:** [github.com/Orisono728/diario-estudio](https://github.com/Orisono728/diario-estudio)
