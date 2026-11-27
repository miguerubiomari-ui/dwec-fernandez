/*
  Tarea 8 · DWEC · Miguel Ángel Fernández Vega
  Formulario de inscripción a las Jornadas de Desarrollo Web 2026.
*/

console.log("app.js cargado");

const form = document.querySelector("#inscripcion");


// ============================================================
// Mostrar y quitar los errores junto al campo
// Cada campo está en un <div class="mb-3"> con su <div class="invalid-feedback">
// ============================================================

function mostrarError(campo, mensaje) {
  campo.classList.add("is-invalid");                         // borde rojo de Bootstrap
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = mensaje;
  aviso.classList.add("d-block");                            // visible también en los radio
}

function quitarError(campo) {
  // En los radio el error es de todo el grupo: se quita "is-invalid" a todos los del mismo name
  if (campo.type === "radio") {
    form.querySelectorAll(`[name="${campo.name}"]`).forEach((radio) => {
      radio.classList.remove("is-invalid");
    });
  } else {
    campo.classList.remove("is-invalid");
  }
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = "";
  aviso.classList.remove("d-block");
}


// ============================================================
// Ejercicio 4 · El mensaje de cada error
// ============================================================

// El texto de cada campo obligatorio cuando está vacío. La clave es el name (o el id, si no tiene name)
const OBLIGATORIOS = {
  nombre: "Escribe tu nombre y apellidos.",
  email: "Escribe tu correo electrónico.",
  email2: "Repite tu correo electrónico.",
  nacimiento: "Indica tu fecha de nacimiento.",
  modalidad: "Elige una modalidad.",
  taller: "Elige un taller para la tarde.",
  condiciones: "Tienes que aceptar las condiciones para inscribirte."
};

function mensajeDe(campo) {
  const v = campo.validity;

  if (v.valueMissing) {
    return OBLIGATORIOS[campo.name || campo.id];
  }
  if (v.typeMismatch) {
    return "Escribe un correo válido, por ejemplo nombre@correo.es.";
  }
  if (v.tooShort) {
    return `Escribe al menos ${campo.minLength} caracteres.`;
  }
  if (v.patternMismatch || v.rangeUnderflow || v.rangeOverflow) {
    return campo.title;
  }
  if (v.customError) {
    return campo.validationMessage;   // el que se puso con setCustomValidity
  }
  return "";
}


// ============================================================
// Ejercicio 4 · La validación al enviar
// ============================================================

form.addEventListener("submit", (e) => {
  e.preventDefault();                  // no se envía hasta comprobar los campos
  console.log("submit: empieza la validación");

  comprobarCorreos();                  // ejercicio 5: el error propio de los correos

  const campos = e.target.querySelectorAll("input, select, textarea");
  let primero = null;                  // primer campo que falla

  campos.forEach((campo) => {
    if (campo.checkValidity()) {
      quitarError(campo);
    } else {
      mostrarError(campo, mensajeDe(campo));
      console.log(`Error en ${campo.name || campo.id}: ${mensajeDe(campo)}`);
      if (primero === null) {
        primero = campo;
      }
    }
  });

  if (primero !== null) {
    console.log("Hay errores: el foco va al primer campo que falla");
    primero.focus();
    return;
  }

  console.log("Todo correcto: se envía el formulario");
  e.target.submit();                   // submit() no vuelve a lanzar el evento "submit"
});


// ============================================================
// Ejercicio 5 · Eventos de los campos
// ============================================================

const comentarios = document.querySelector("#comentarios");
const contador = document.querySelector("#contador");
const nivel = document.querySelector("#nivel");
const valorNivel = document.querySelector("#valorNivel");
const email = document.querySelector("#email");
const email2 = document.querySelector("#email2");

// El contador de la textarea, en directo
comentarios.addEventListener("input", () => {
  contador.textContent = comentarios.value.length;
  console.log(`Comentarios: ${comentarios.value.length} caracteres`);
});

// El valor del range, en directo
nivel.addEventListener("input", () => {
  valorNivel.textContent = nivel.value;
  console.log(`Nivel de JavaScript: ${nivel.value}`);
});

// Error propio cuando los dos correos no coinciden
function comprobarCorreos() {
  if (email2.value !== "" && email2.value !== email.value) {
    email2.setCustomValidity("Los dos correos no coinciden.");
  } else {
    email2.setCustomValidity("");
  }
}

// Se comprueba al escribir en cualquiera de los dos correos (también al corregir el primero)
[email, email2].forEach((campo) => {
  campo.addEventListener("input", () => {
    comprobarCorreos();
    if (email2.checkValidity()) {
      quitarError(email2);             // si ya coinciden, desaparece el error de «Repite el correo»
    }
  });
});

// El error de un campo desaparece en cuanto se corrige
form.querySelectorAll("input, select, textarea").forEach((campo) => {
  campo.addEventListener("input", () => {
    if (campo.checkValidity()) {
      quitarError(campo);
    }
  });
});

// Al borrar: sin errores, contador a 0 y nivel a 5
form.addEventListener("reset", () => {
  console.log("reset: se quitan los errores");
  form.querySelectorAll("input, select, textarea").forEach((campo) => {
    quitarError(campo);
  });
  email2.setCustomValidity("");        // setCustomValidity no se borra solo con el reset
  contador.textContent = "0";
  valorNivel.textContent = "5";
});


// ============================================================
// Ejercicio 6 · Resumen con FormData
// ============================================================

const verResumen = document.querySelector("#verResumen");
const resumen = document.querySelector("#resumen");
const avisoResumen = document.querySelector("#avisoResumen");

verResumen.addEventListener("click", () => {
  const datos = new FormData(form);
  let total = 0;

  resumen.textContent = "";            // se vacía la lista antes de pintarla otra vez

  for (const [campo, valor] of datos) {
    const li = document.createElement("li");
    li.classList.add("list-group-item");
    li.textContent = `${campo}: ${valor === "" ? "(vacío)" : valor}`;
    resumen.append(li);
    total++;
  }

  avisoResumen.textContent = `${total} datos. «Repite el correo» no sale porque no tiene name, y las condiciones solo salen si están marcadas.`;
  console.log(`Resumen: ${total} datos`);
});