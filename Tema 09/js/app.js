/*
  Tarea 9 · DWEC · Miguel Ángel Fernández Vega
  Laboratorio de eventos.

  Cómo usar esta plantilla:
  · El HTML ya está hecho. Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
  · Los eventos, con addEventListener. El atributo onclick y la propiedad .onclick solo salen
    en el ejercicio 1, para compararlos.
  · Flechas en los callbacks; declaración, function nombre() { ... }, para las funciones con nombre.
    Dentro de una flecha, this NO es el elemento: usa e.target o e.currentTarget.
  · Los resultados se pintan en la página con createElement, textContent, classList y append.
    Nada de alert().
  · Cada ejercicio deja también su rastro en la consola con console.log().
  · let y const, nunca var. Compara siempre con ===. Comillas rectas.
  · El ejercicio 6 (cookies) solo funciona con Live Server, no abriendo el archivo con doble clic.
*/

console.log("app.js cargado");


// ============================================================
// Ejercicio 1 · Tres formas de enganchar un evento
// ============================================================

const registro1 = document.querySelector("#registro1");

// Ya está hecha: escribe una línea en el registro del ejercicio 1
function anotar1(forma, texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "py-1");
  const negrita = document.createElement("strong");
  negrita.textContent = forma;
  li.append(negrita, `: ${texto}`);
  registro1.append(li);
  console.log(`Ejercicio 1 · ${forma}: ${texto}`);
}

// Forma 1: el atributo onclick del HTML llama a esta función. Ya está hecha: es el modelo
function formaAtributo() {
  anotar1("atributo onclick", "mezcla HTML y JavaScript; solo se ve en código antiguo");
}

// Forma 2: onclick es una propiedad y solo guarda un manejador; el segundo sustituye al primero
const btnPropiedad = document.querySelector("#btnPropiedad");

btnPropiedad.onclick = () => {
  anotar1("propiedad onclick", "primer manejador");
};

btnPropiedad.onclick = () => {
  anotar1("propiedad onclick", "segundo manejador");
};

// Forma 3: addEventListener añade manejadores sin borrar los anteriores
const btnListener = document.querySelector("#btnListener");

btnListener.addEventListener("click", () => {
  anotar1("addEventListener", "primer manejador");
});

btnListener.addEventListener("click", () => {
  anotar1("addEventListener", "segundo manejador");
});

// once: true quita el manejador después del primer clic
const btnUnaVez = document.querySelector("#btnUnaVez");

btnUnaVez.addEventListener("click", (e) => {
  console.log("e.target:", e.target);
  console.log("e.currentTarget:", e.currentTarget);
  anotar1("once", "este botón solo responde una vez");
  e.currentTarget.textContent = "Ya no responde";
}, { once: true });

// Ya está hecha: vacía el registro (también la usa el atajo del ejercicio 2)
function limpiarRegistro1() {
  registro1.textContent = "";
}

const limpiar1 = document.querySelector("#limpiar1");

limpiar1.addEventListener("click", () => {
  limpiarRegistro1();
  console.log("Registro 1 vaciado");
});

// ============================================================
// Ejercicio 2 · Teclado
// ============================================================

const teclas = document.querySelector("#teclas");
const tecla = document.querySelector("#tecla");
const codigo = document.querySelector("#codigo");

// Ya está hecha: enciende (verde) o apaga la etiqueta de una tecla modificadora
function marcar(etiqueta, pulsada) {
  etiqueta.classList.toggle("text-bg-success", pulsada);
  etiqueta.classList.toggle("text-bg-light", !pulsada);
}

const mayus = document.querySelector("#mayus");
const ctrl = document.querySelector("#ctrl");
const alt = document.querySelector("#alt");

// Muestra la tecla pulsada y enciende las modificadoras
teclas.addEventListener("keydown", (e) => {
  tecla.textContent = e.key;
  codigo.textContent = e.code;
  marcar(mayus, e.shiftKey);
  marcar(ctrl, e.ctrlKey);
  marcar(alt, e.altKey);
  console.log(`Tecla: key=${e.key}, code=${e.code}`);
});

const soloCifras = document.querySelector("#soloCifras");
const aviso2 = document.querySelector("#aviso2");

// Cancela los caracteres que no son cifras; deja pasar las teclas especiales y los atajos con Ctrl
soloCifras.addEventListener("keydown", (e) => {
  if (e.key.length === 1 && !/[0-9]/.test(e.key) && !e.ctrlKey) {
    e.preventDefault();
    aviso2.textContent = `«${e.key}» no es una cifra: no se escribe.`;
    console.log(`Tecla bloqueada: ${e.key}`);
  } else {
    aviso2.textContent = "";
  }
});

// Atajo para toda la página: Esc limpia
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    limpiarRegistro1();
    registro3.textContent = "";
    teclas.value = "";
    tecla.textContent = "–";
    codigo.textContent = "–";
    console.log("Esc: registros y teclado limpios");
  }
});


// ============================================================
// Ejercicio 3 · Captura y burbujeo
// ============================================================

const registro3 = document.querySelector("#registro3");
const verCaptura = document.querySelector("#verCaptura");
const pararEnMedio = document.querySelector("#pararEnMedio");
let ultimoEvento = null;

// Ya está hecha: escribe en #registro3 la fase y la caja que está escuchando (e.currentTarget).
// El MISMO objeto event viaja por las tres cajas: si llega otro, es un clic nuevo y la lista empieza de cero.
function anotar3(e, fase) {
  if (e !== ultimoEvento) {
    registro3.textContent = "";
    ultimoEvento = e;
  }
  const li = document.createElement("li");
  li.textContent = `${fase} en ${e.currentTarget.id} (target: ${e.target.id})`;
  registro3.append(li);
  console.log(`Ejercicio 3 · ${li.textContent}`);
}

// Cada caja tiene dos manejadores: uno de captura y otro de burbujeo
const cajas = document.querySelectorAll("#exterior, #medio, #interior");

cajas.forEach((caja) => {
  // Captura (true): el evento baja desde exterior hacia la caja pulsada
  caja.addEventListener("click", (e) => {
    if (verCaptura.checked) {
      anotar3(e, "captura");
    }
  }, true);

  // Burbujeo: el evento sube desde la caja pulsada hacia exterior
  caja.addEventListener("click", (e) => {
    anotar3(e, "burbujeo");

    if (pararEnMedio.checked && e.currentTarget.id === "medio") {
      e.stopPropagation();
      registro3.lastElementChild.append(" → stopPropagation()");
      console.log("Propagación detenida en medio");
    }
  });
});

// ============================================================
// Ejercicio 4 · Delegación: un solo manejador para toda la lista
// ============================================================

const ideas = document.querySelector("#ideas");
const idea = document.querySelector("#idea");

// Ya está hecha: cuenta las ideas tachadas y escribe «1 de 3» en #totalIdeas
function actualizarTotal() {
  const hechas = ideas.querySelectorAll(".text-decoration-line-through").length;
  document.querySelector("#totalIdeas").textContent = `${hechas} de ${ideas.children.length}`;
}

// Crea un <li> igual que los del HTML y lo añade a la lista, sin manejadores propios
function crearIdea(texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "d-flex", "align-items-center", "gap-2");

  const span = document.createElement("span");
  span.classList.add("flex-grow-1");
  span.textContent = texto;

  const boton = document.createElement("button");
  boton.type = "button";
  boton.classList.add("btn-close");
  boton.setAttribute("aria-label", "Borrar");

  li.append(span, boton);
  ideas.append(li);
  console.log(`Idea creada: ${texto}`);
}

const formIdea = document.querySelector("#formIdea");

formIdea.addEventListener("submit", (e) => {
  e.preventDefault();
  const texto = idea.value.trim();

  if (texto === "") {
    idea.classList.add("is-invalid");
    console.log("Idea vacía: no se añade");
    return;
  }

  idea.classList.remove("is-invalid");
  crearIdea(texto);
  e.target.reset();
  actualizarTotal();
});

// Al volver a escribir se quita el aviso de error
idea.addEventListener("input", () => {
  idea.classList.remove("is-invalid");
});

// Delegación: un solo manejador en la lista para todas las ideas, también las nuevas
ideas.addEventListener("click", (e) => {
  const li = e.target.closest("li");

  if (li === null) {
    return;
  }

  if (e.target.classList.contains("btn-close")) {
    li.remove();
    console.log("Idea borrada");
  } else {
    li.classList.toggle("text-decoration-line-through");
    li.classList.toggle("text-body-secondary");
    console.log("Idea tachada o destachada");
  }

  actualizarTotal();
});

actualizarTotal();


// ============================================================
// Ejercicio 5 · Comprobador con expresiones regulares
// ============================================================

// ^ y $: la expresión tiene que cubrir el texto entero, no solo un trozo
const REGLAS = {
  dni: /^[0-9]{8}[A-Z]$/i,                                    // ya está hecha: es el modelo
  cp: /^(0[1-9]|[1-4][0-9]|5[0-2])[0-9]{3}$/,                 // provincia de 01 a 52 y tres cifras
  telefono: /^[6789][0-9]{8}$/,                               // nueve cifras, empieza por 6, 7, 8 o 9
  matricula: /^[0-9]{4} ?[BCDFGHJKLMNPRSTVWXYZ]{3}$/i,        // cuatro cifras y tres consonantes
  correo: /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i                     // algo @ algo . dos letras o más
};

const comprobador = document.querySelector("#comprobador");
const patron = document.querySelector("#patron");

// Delegación: el evento input de cada campo sube hasta el formulario
comprobador.addEventListener("input", (e) => {
  const campo = e.target;
  const regla = REGLAS[campo.id];
  const valor = campo.value.trim();
  patron.textContent = String(regla);

  if (valor === "") {
    campo.classList.remove("is-valid", "is-invalid");
    return;
  }

  const correcto = regla.test(valor);
  campo.classList.toggle("is-valid", correcto);
  campo.classList.toggle("is-invalid", !correcto);
  console.log(`Campo ${campo.id}: ${correcto ? "correcto" : "incorrecto"}`);
});

const ocultar = document.querySelector("#ocultar");

ocultar.addEventListener("click", () => {
  const texto = document.querySelector("#texto5").value;
  const expresion = /[6789][0-9]{8}/g;

  // match() devuelve null si no encuentra ningún teléfono
  const encontrados = texto.match(expresion);
  const total = encontrados === null ? 0 : encontrados.length;

  document.querySelector("#resultado5").textContent = texto.replace(expresion, "*********");
  document.querySelector("#aviso5").textContent = `Teléfonos ocultados: ${total}.`;
  console.log(`Teléfonos ocultados: ${total}`);
});


// ============================================================
// Ejercicio 6 · Preferencias en cookies
// ============================================================

const TREINTA_DIAS = 60 * 60 * 24 * 30;                      // max-age va en segundos
const formPrefs = document.querySelector("#formPrefs");
const nombre6 = document.querySelector("#nombre6");

// Ya está hecha: crea o cambia UNA cookie (las demás siguen ahí). Es el modelo para escribirlas
function guardarCookie(nombre, valor) {
  document.cookie = `${nombre}=${encodeURIComponent(valor)}; max-age=${TREINTA_DIAS}; path=/; SameSite=Lax`;
}

// Devuelve el valor de la cookie ya decodificado, o null si no existe
function leerCookie(nombre) {
  const inicio = `${nombre}=`;
  const trozo = document.cookie.split("; ").find((c) => c.startsWith(inicio));

  if (trozo === undefined) {
    return null;
  }

  // slice se queda con todo lo que va detrás del primer "="
  return decodeURIComponent(trozo.slice(inicio.length));
}

// Con max-age=0 el navegador elimina la cookie
function borrarCookie(nombre) {
  document.cookie = `${nombre}=; max-age=0; path=/; SameSite=Lax`;
  console.log(`Cookie borrada: ${nombre}`);
}

// Ya está hecha: pone toda la página en tema claro u oscuro (el atributo data-bs-theme de Bootstrap)
function aplicarTema(tema) {
  document.documentElement.setAttribute("data-bs-theme", tema === "oscuro" ? "dark" : "light");
}

// Lee las cookies y actualiza la página con lo que haya guardado
function mostrarPreferencias() {
  const nombre = leerCookie("nombre");
  const tema = leerCookie("tema") === "oscuro" ? "oscuro" : "claro";
  const saludo = document.querySelector("#saludo");

  aplicarTema(tema);
  document.querySelector(tema === "oscuro" ? "#temaOscuro" : "#temaClaro").checked = true;

  if (nombre === null) {
    nombre6.value = "";
    saludo.textContent = "No hay preferencias guardadas.";
  } else {
    nombre6.value = nombre;
    saludo.textContent = `Hola, ${nombre}. Tu tema es el ${tema}.`;
  }

  document.querySelector("#verCookies").textContent = document.cookie || "(vacío)";
  console.log(`Preferencias: nombre=${nombre}, tema=${tema}`);
}

formPrefs.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = nombre6.value.trim();

  if (nombre === "") {
    nombre6.classList.add("is-invalid");
    console.log("Nombre vacío: no se guarda nada");
    return;
  }

  nombre6.classList.remove("is-invalid");
  const tema = document.querySelector("[name='tema']:checked").value;

  guardarCookie("nombre", nombre);
  guardarCookie("tema", tema);
  console.log("Preferencias guardadas");
  mostrarPreferencias();
});

document.querySelector("#borrarPrefs").addEventListener("click", () => {
  borrarCookie("nombre");
  borrarCookie("tema");
  formPrefs.reset();
  nombre6.classList.remove("is-invalid");
  mostrarPreferencias();
});

// Al cargar la página: lo que haya guardado de la otra vez
mostrarPreferencias();