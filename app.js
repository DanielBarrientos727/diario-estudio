const CLAVE_ALMACENAMIENTO = "diario-estudio-sesiones";

const formulario = document.getElementById("formulario-sesion");
const campoFecha = document.getElementById("fecha");
const campoTema = document.getElementById("tema");
const campoMinutos = document.getElementById("minutos");

const mensajeFormulario = document.getElementById("mensaje-formulario");
const rachaNumero = document.getElementById("racha-numero");
const rachaEtiqueta = document.getElementById("racha-etiqueta");
const listaSesiones = document.getElementById("lista-sesiones");
const historialVacio = document.getElementById("historial-vacio");

const errores = {
  fecha: document.getElementById("error-fecha"),
  tema: document.getElementById("error-tema"),
  minutos: document.getElementById("error-minutos")
};

const formateadorFecha = new Intl.DateTimeFormat("es", {
  day: "numeric",
  month: "long",
  year: "numeric"
});

let sesiones = [];

function iniciar() {
  sesiones = cargarSesiones();
  campoFecha.value = obtenerFechaHoy();

  actualizarInterfaz();

  formulario.addEventListener("submit", manejarEnvio);
  formulario.addEventListener("input", manejarCambioEnFormulario);
}

/* Fechas locales */

function agregarCero(numero) {
  return numero < 10 ? "0" + numero : String(numero);
}

function formatearFecha(fecha) {
  return (
    fecha.getFullYear() +
    "-" +
    agregarCero(fecha.getMonth() + 1) +
    "-" +
    agregarCero(fecha.getDate())
  );
}

function obtenerFechaHoy() {
  return formatearFecha(new Date());
}

function crearFechaLocal(partes) {
  const fecha = new Date(2000, 0, 1, 12, 0, 0, 0);
  fecha.setFullYear(partes.anio, partes.mes - 1, partes.dia);
  return fecha;
}

function separarFecha(texto) {
  if (typeof texto !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(texto)) {
    return null;
  }

  const partes = texto.split("-");
  const anio = Number(partes[0]);
  const mes = Number(partes[1]);
  const dia = Number(partes[2]);

  const fecha = crearFechaLocal({ anio: anio, mes: mes, dia: dia });
  const esValida =
    fecha.getFullYear() === anio &&
    fecha.getMonth() === mes - 1 &&
    fecha.getDate() === dia;

  if (!esValida) {
    return null;
  }

  return { anio: anio, mes: mes, dia: dia };
}

function obtenerDiaAnterior(textoFecha) {
  const partes = separarFecha(textoFecha);
  if (!partes) {
    return null;
  }

  const fecha = crearFechaLocal(partes);
  fecha.setDate(fecha.getDate() - 1);
  return formatearFecha(fecha);
}

function formatearFechaVisible(textoFecha) {
  const partes = separarFecha(textoFecha);
  if (!partes) {
    return textoFecha;
  }

  return formateadorFecha.format(crearFechaLocal(partes));
}

/* Almacenamiento local */

function esSesionValida(sesion) {
  return (
    sesion !== null &&
    typeof sesion === "object" &&
    separarFecha(sesion.fecha) !== null &&
    typeof sesion.tema === "string" &&
    sesion.tema.trim() !== "" &&
    typeof sesion.minutos === "number" &&
    Number.isInteger(sesion.minutos) &&
    sesion.minutos > 0
  );
}

function cargarSesiones() {
  try {
    const datosGuardados = localStorage.getItem(CLAVE_ALMACENAMIENTO);
    if (!datosGuardados) {
      return [];
    }

    const datos = JSON.parse(datosGuardados);
    if (!Array.isArray(datos)) {
      return [];
    }

    const sesionesValidas = [];
    for (const sesion of datos) {
      if (esSesionValida(sesion)) {
        sesionesValidas.push({
          fecha: sesion.fecha,
          tema: sesion.tema.trim(),
          minutos: sesion.minutos
        });
      }
    }

    return sesionesValidas;
  } catch (error) {
    return [];
  }
}

function guardarSesiones() {
  try {
    localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(sesiones));
    return true;
  } catch (error) {
    return false;
  }
}

/* Validación del formulario */

function validarFecha(valor) {
  if (valor === "") {
    return "Selecciona una fecha.";
  }
  if (separarFecha(valor) === null) {
    return "Ingresa una fecha válida.";
  }
  return "";
}

function validarTema(valor) {
  if (valor.trim() === "") {
    return "Escribe el tema que estudiaste.";
  }
  return "";
}

function validarMinutos(valor) {
  const texto = valor.trim();

  if (texto === "") {
    return "Ingresa la cantidad de minutos.";
  }

  if (!/^\d+$/.test(texto)) {
    return "Ingresa un número entero mayor que 0.";
  }

  const minutos = Number(texto);
  if (!Number.isSafeInteger(minutos) || minutos <= 0) {
    return "Ingresa un número entero mayor que 0.";
  }

  return "";
}

function mostrarErrorCampo(campo, elementoError, mensaje) {
  if (mensaje) {
    elementoError.textContent = mensaje;
    elementoError.hidden = false;
    campo.setAttribute("aria-invalid", "true");
  } else {
    elementoError.textContent = "";
    elementoError.hidden = true;
    campo.removeAttribute("aria-invalid");
  }
}

function mostrarMensajeFormulario(texto, tipo) {
  mensajeFormulario.textContent = texto;
  mensajeFormulario.classList.remove("es-exito", "es-error");
  mensajeFormulario.classList.add(tipo === "error" ? "es-error" : "es-exito");
  mensajeFormulario.hidden = false;
}

function ocultarMensajeFormulario() {
  mensajeFormulario.textContent = "";
  mensajeFormulario.classList.remove("es-exito", "es-error");
  mensajeFormulario.hidden = true;
}

function manejarCambioEnFormulario(evento) {
  const campo = evento.target;

  if (campo === campoFecha) {
    mostrarErrorCampo(campoFecha, errores.fecha, "");
  } else if (campo === campoTema) {
    mostrarErrorCampo(campoTema, errores.tema, "");
  } else if (campo === campoMinutos) {
    mostrarErrorCampo(campoMinutos, errores.minutos, "");
  }

  ocultarMensajeFormulario();
}

function manejarEnvio(evento) {
  evento.preventDefault();
  ocultarMensajeFormulario();

  const errorFecha = validarFecha(campoFecha.value);
  const errorTema = validarTema(campoTema.value);
  const errorMinutos = validarMinutos(campoMinutos.value);

  mostrarErrorCampo(campoFecha, errores.fecha, errorFecha);
  mostrarErrorCampo(campoTema, errores.tema, errorTema);
  mostrarErrorCampo(campoMinutos, errores.minutos, errorMinutos);

  if (errorFecha || errorTema || errorMinutos) {
    if (errorFecha) {
      campoFecha.focus();
    } else if (errorTema) {
      campoTema.focus();
    } else {
      campoMinutos.focus();
    }
    return;
  }

  const nuevaSesion = {
    fecha: campoFecha.value,
    tema: campoTema.value.trim(),
    minutos: Number(campoMinutos.value)
  };

  sesiones.push(nuevaSesion);

  if (!guardarSesiones()) {
    sesiones.pop();
    mostrarMensajeFormulario(
      "No se pudo guardar la sesión. Revisa si el almacenamiento del navegador está disponible.",
      "error"
    );
    return;
  }

  actualizarInterfaz();
  formulario.reset();
  campoFecha.value = obtenerFechaHoy();
  mostrarMensajeFormulario("Sesión registrada correctamente.", "exito");
}

/* Racha */

function calcularRacha(listaSesiones, fechaHoy) {
  const fechasConEstudio = new Set();

  for (const sesion of listaSesiones) {
    fechasConEstudio.add(sesion.fecha);
  }

  let fechaReferencia;

  if (fechasConEstudio.has(fechaHoy)) {
    fechaReferencia = fechaHoy;
  } else {
    const fechaAyer = obtenerDiaAnterior(fechaHoy);
    if (fechasConEstudio.has(fechaAyer)) {
      fechaReferencia = fechaAyer;
    } else {
      return 0;
    }
  }

  let racha = 0;
  let fechaActual = fechaReferencia;

  while (fechasConEstudio.has(fechaActual)) {
    racha += 1;
    fechaActual = obtenerDiaAnterior(fechaActual);
  }

  return racha;
}

function mostrarRacha() {
  const racha = calcularRacha(sesiones, obtenerFechaHoy());

  rachaNumero.textContent = String(racha);
  rachaEtiqueta.textContent =
    racha === 1 ? "día consecutivo de estudio" : "días consecutivos de estudio";
}

/* Historial */

function ordenarSesiones(lista) {
  return lista
    .map(function (sesion, posicion) {
      return { sesion: sesion, posicion: posicion };
    })
    .sort(function (a, b) {
      if (a.sesion.fecha === b.sesion.fecha) {
        return b.posicion - a.posicion;
      }
      return a.sesion.fecha < b.sesion.fecha ? 1 : -1;
    })
    .map(function (elemento) {
      return elemento.sesion;
    });
}

function mostrarHistorial() {
  listaSesiones.textContent = "";

  if (sesiones.length === 0) {
    historialVacio.hidden = false;
    listaSesiones.hidden = true;
    return;
  }

  historialVacio.hidden = true;
  listaSesiones.hidden = false;

  const sesionesOrdenadas = ordenarSesiones(sesiones);

  for (const sesion of sesionesOrdenadas) {
    const elemento = document.createElement("li");
    elemento.className = "sesion";

    const info = document.createElement("div");
    info.className = "sesion-info";

    const fecha = document.createElement("time");
    fecha.className = "sesion-fecha";
    fecha.dateTime = sesion.fecha;
    fecha.textContent = formatearFechaVisible(sesion.fecha);

    const tema = document.createElement("p");
    tema.className = "sesion-tema";
    tema.textContent = sesion.tema;

    info.appendChild(fecha);
    info.appendChild(tema);

    const minutos = document.createElement("span");
    minutos.className = "sesion-minutos";
    minutos.textContent =
      sesion.minutos + (sesion.minutos === 1 ? " minuto" : " minutos");

    elemento.appendChild(info);
    elemento.appendChild(minutos);
    listaSesiones.appendChild(elemento);
  }
}

/* Interfaz */

function actualizarInterfaz() {
  mostrarRacha();
  mostrarHistorial();
}

iniciar();
