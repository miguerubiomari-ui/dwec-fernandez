/*
  Tarea 7 · DWEC · Miguel Ángel Fernández Vega
  Funciones, flechas y clases.

  Cómo usar esta plantilla:
  · Hay una función por botón. Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
  · La regla de este tema:
      - declaración, function nombre() { ... }, para las funciones con nombre, como las de los botones;
      - FLECHA para todos los callbacks: forEach, map, filter, sort, reduce, find, some...;
      - nunca una flecha como método: en las clases, la forma corta media() { ... }.
  · Los resultados se pintan en la página como en los temas 5 y 6: createElement, textContent, classList y append.
  · Cada función deja también su rastro en la consola con console.log().
  · let y const, nunca var. Compara siempre con ===. Comillas rectas.
*/

console.log("app.js cargado");


// ============================================================
// Ayuda: pinta una lista de textos en un <ul class="list-group">
// (ya está hecha, y su forEach ya lleva una flecha: es el modelo)
// ============================================================

function pintarLista(selector, textos) {
  const lista = document.querySelector(selector);
  lista.textContent = "";

  textos.forEach((texto) => {
    const li = document.createElement("li");
    li.classList.add("list-group-item");
    li.textContent = texto;
    lista.append(li);
  });
}


// ============================================================
// Ejercicio 1 · Precio final
// ============================================================


function calcularPrecio(base, iva= 21, descuento= 0) {
 
  const sinIva = base - (base * descuento) /100; //Primero se aplica el descuento

  return sinIva + (sinIva * iva) / 100;
}

// Ya está hecha: 74.8 → "74.80 €"
function formatearEuros(cantidad) {
  return cantidad.toFixed(2) + " €";
}

function mostrarPrecio() {


  const textoBase = document.querySelector("#base").value.trim();
  const iva = Number(document.querySelector("#iva").value);
  const textoDescuento = document.querySelector("#descuento").value.trim();
  const error = document.querySelector("#error1");
  
  // Base vacía (o que no sea un número) -> error y salimos
  const base = Number(textoBase);
  if (textoBase === "" || Number.isNaN(base) || base < 0) {
    error.textContent = "Escribe una base válida (un número igual o mayor que 0).";
    error.classList.remove("d-none");
    console.log("Ejercicio 1: base no válida →", textoBase);
    return;
  }

  let precioFinal;
  let descuento;

  if(textoDescuento === ""){
    descuento = 0;
    precioFinal = calcularPrecio(base, iva);
  } else{
    descuento = Number(textoDescuento);
    if (Number.isNaN(descuento) || descuento < 0 || descuento > 100){
      error.textContent = "El descuento tiene que ser entre 0 y 100";
      error.classList.remove("d-none");
      console.log("Ejercicio 1: descuento no válido →", textoDescuento);
      return;
    }
    precioFinal = calcularPrecio(base, iva, descuento);
  }
  error.classList.add("d-none");
  pintarLista("#salida1", [
    `Precio sin IVA: ${formatearEuros(base)}`,
    `Descuento: ${descuento} %`,
    `IVA: ${iva} %`,
    `Precio final: ${formatearEuros(precioFinal)}`]);
    console.log("Ejercicio 1: precio final →", precioFinal);
}


// ============================================================
// Ejercicio 2 · Películas: de function a flecha
// ============================================================

const peliculas = [
  { titulo: "El laberinto del fauno", anio: 2006, duracion: 118 },
  { titulo: "Coco", anio: 2017, duracion: 105 },
  { titulo: "Interstellar", anio: 2014, duracion: 169 },
  { titulo: "Regreso al futuro", anio: 1985, duracion: 116 },
  { titulo: "Parásitos", anio: 2019, duracion: 132 },
  { titulo: "Toy Story", anio: 1995, duracion: 81 }
];

// Ya está hecha: una película como texto, «Coco (2017) · 105 min»
function comoTexto(pelicula) {
  return `${pelicula.titulo} (${pelicula.anio}) · ${pelicula.duracion} min`;
}

function verTitulos() {
  const titulos = peliculas.map(function (pelicula) {
    return pelicula.titulo;
  });
  pintarLista("#salida2", titulos);
  document.querySelector("#mensaje2").textContent = `${titulos.length} títulos.`;
  console.log("Ejercicio 2: map →", titulos);
}

function verLargas() {
  const largas = peliculas.filter(function (pelicula) {
    return pelicula.duracion > 120;
  });
  pintarLista("#salida2", largas.map(comoTexto));   // comoTexto ya es una función: se pasa sin paréntesis
  document.querySelector("#mensaje2").textContent = `${largas.length} películas duran más de 2 horas.`;
  console.log("Ejercicio 2: filter →", largas);
}

function ordenarPorAnio() {
  const ordenadas = [...peliculas].sort(function (a, b) {   // una copia: sort cambia el original
    return a.anio - b.anio;
  });
  pintarLista("#salida2", ordenadas.map(comoTexto));
  document.querySelector("#mensaje2").textContent = "De la más antigua a la más reciente.";
  console.log("Ejercicio 2: sort →", ordenadas);
}

function verDuracionTotal() {
  const minutos = peliculas.reduce(function (total, pelicula) {
    return total + pelicula.duracion;
  }, 0);
  pintarLista("#salida2", [`${minutos} minutos de películas`]);
  document.querySelector("#mensaje2").textContent = "La suma de las seis duraciones.";
  console.log("Ejercicio 2: reduce →", minutos);
}

function buscarAntigua() {

  const antigua = peliculas.find((pelicula) => pelicula.anio < 1990);

  if (antigua === undefined){
    pintarLista("#salida2", []); //Vacía la lista
    document.querySelector("#mensaje2").textContent = "No jay ninguna pelicula anterior a 1990";
    console.log("Ejercicio 2: find → no encontrada");
    return;
  }

  pintarLista("#salida2",[comoTexto(antigua)]);
  document.querySelector("#mensaje2").textContent = "La primera película anterior a 1990";
  console.log("Ejercicio 2: find →", antigua);
}


// ============================================================
// Ejercicio 3 · Tu propio callback
// ============================================================

const numeros = [3, -1, 4, -1, 5, 9];
document.querySelector("#numeros3").textContent = `const numeros = [${numeros.join(", ")}];`;


function transformar(lista, operacion) {
  const resultado = [];
  for (const elemento of lista){
    resultado.push(operacion(elemento));
  }
  return resultado;
}

// Ya está hecha: escribe en #salida3 tu resultado, el de map y numeros
function mostrar3(nombre, resultado, conMap) {
  const salida = document.querySelector("#salida3");
  salida.textContent = "";
  const lineas = [
    `${nombre} → [${resultado.join(", ")}]`,
    `con map → [${conMap.join(", ")}]`,
    `numeros → [${numeros.join(", ")}] (no cambia)`
  ];
  lineas.forEach((linea) => {
    const p = document.createElement("p");
    p.classList.add("mb-1");
    p.textContent = linea;
    salida.append(p);
  });
}

// El modelo: funcionará cuando hayas escrito transformar()
function verDobles() {
  const resultado = transformar(numeros, (n) => n * 2);
  mostrar3("dobles", resultado, numeros.map((n) => n * 2));
  console.log("Ejercicio 3: dobles →", resultado);
}

function verCuadrados() {

  const resultado = transformar(numeros,(n) => n ** 2);
  mostrar3("cuadrados", resultado, numeros.map((n) => n ** 2));
  console.log("Ejercicio 3: cuadrados →", resultado);
}

function verAbsolutos() {


  const resultado = transformar(numeros, Math.abs);
  mostrar3("aboslutos", resultado, numeros.map(Math.abs));
  console.log("Ejercicio 3: absolutos →", resultado);
}


// ============================================================
// Ejercicio 4 · Dos contadores con closure
// ============================================================


function crearContador(paso = 1) {
  let cuenta = 0;
  return () => {
    cuenta += paso;
    return cuenta;
  };
}

const contarDeUno = crearContador();
const contarDeCinco = crearContador(5);

// El modelo
function sumarUno() {
  const valor = contarDeUno();
  document.querySelector("#cuenta1").textContent = valor;
  console.log("Ejercicio 4: de 1 en 1 →", valor);
}

function sumarCinco() {
  // TODO: lo mismo con contarDeCinco y #cuenta5.
  const valor = contarDeCinco();
  document.querySelector("#cuenta5").textContent = valor;
  console.log("Ejercicio 4: de 5 en 5 →", valor);
}


// ============================================================
// Ejercicio 5 · Clases
// ============================================================

class Alumno {
  constructor(nombre, curso) {
    this.nombre = nombre;
    this.curso = curso;
    this.notas = [];
  }

anadirNota(nota) {
  if (Number.isNaN(nota) || nota < 0 || nota > 10) {
    return false;
  }
  this.notas.push(nota);
    return true;
  }

  media(){
    if (this.notas.length === 0){
      return 0;
    }
    const suma = this.notas.reduce((total, nota) => total + nota, 0);
    return suma / this.notas.length;
  }

  presentarse() {
    return `${this.nombre}, de ${this.curso}`;
  }
}

class AlumnoFCT extends Alumno {


  constructor(nombre, curso, empresa){
    super(nombre, curso); // Siempre primero: Creal la parte Alumno
    this.empresa = empresa;
  }

  //Reutiliza el presentasrse del padre con super y le añade la empresa
  presentarse(){
    return `${super.presentarse()}, en prácticas en ${this.empresa}`;
  }

}

const alumnos = [];


  const lucia = new Alumno("Lucía Martín", "2º DAW");
  lucia.anadirNota(8);
  lucia.anadirNota(8);

  const marcos = new AlumnoFCT("Marcos Ruiz", "2º DAW", "TecnoSur");
  marcos.anadirNota(7);
  marcos.anadirNota(7.5);

  alumnos.push(lucia, marcos);

// Ya está hecha: pinta una tarjeta por alumno en #listaAlumnos y actualiza #totalAlumnos
function pintarAlumnos() {
  const contenedor = document.querySelector("#listaAlumnos");
  contenedor.textContent = "";

  alumnos.forEach((alumno) => {
    const columna = document.createElement("div");
    columna.classList.add("col-12", "col-md-6", "col-xl-4");

    const tarjeta = document.createElement("div");
    tarjeta.classList.add("border", "rounded", "p-2", "h-100");

    const frase = document.createElement("p");
    frase.classList.add("mb-1");
    frase.textContent = alumno.presentarse();

    const media = document.createElement("span");
    media.classList.add("badge", "me-1");
    if (alumno.notas.length === 0) {
      media.classList.add("text-bg-secondary");
      media.textContent = "Sin notas";
    } else {
      media.classList.add(alumno.media() >= 5 ? "text-bg-success" : "text-bg-danger");
      media.textContent = `Media ${alumno.media().toFixed(2)}`;
    }

    tarjeta.append(frase, media);

    if (alumno instanceof AlumnoFCT) {
      const fct = document.createElement("span");
      fct.classList.add("badge", "text-bg-info");
      fct.textContent = "FCT";
      tarjeta.append(fct);
    }

    columna.append(tarjeta);
    contenedor.append(columna);
  });

  document.querySelector("#totalAlumnos").textContent = alumnos.length;
}

function crearAlumno() {


  const nombre = document.querySelector("#nombre5").value.trim();
  const curso = document.querySelector("#curso5").value.trim();
  const empresa = document.querySelector("#empresa5").value.trim();
  const textoNotas = document.querySelector("#notas5").value.trim();
  const error = document.querySelector("#error5");

  if (nombre === ""){
    error.textContent = "El nombre no puede estar vacío";
    error.classList.remove("d-none");
    return;
  }

  let notas = [];
  if (textoNotas !== ""){
    const trozos = textoNotas.split(",");
    notas = trozos.map((texto) => Number(texto.trim()));

    const hayVacias = trozos.some((texto) => texto.trim() === "");
    const hayInvalidas = notas.some((n) => Number.isNaN(n) || n < 0  || n > 10);

    if (hayInvalidas || hayVacias) {
      error.textContent = "Las notas deben de ser números entre 0 y 10, separados por comas.";
      error.classList.remove("d-none");
      console.log("Ejercicio 5: notas no válidas →", textoNotas);
      return;
    }
  }

  const alumno = empresa === "" ? new Alumno(nombre, curso) : new AlumnoFCT(nombre, curso, empresa);

  notas.forEach((n) => alumno.anadirNota(n));

  alumnos.push(alumno);
  error.classList.add("d-none");

  document.querySelector("#nombre5").value = "";
  document.querySelector("#empresa5").value = "";
  document.querySelector("#notas5").value = "";

  pintarAlumnos();
  console.log("Ejercicio 5: alumno creado →", alumno);
}

pintarAlumnos();


// ============================================================
// Ejercicio 6 · Fechas y textos
// ============================================================


function diasHasta(fecha) {

  const hoy = new Date();
  hoy.setHours(0,0,0,0,);
  const msPorDia = 1000 * 60 * 60 * 24;
  return Math.round((fecha - hoy) / msPorDia);
}

function mostrarDias() {
  const valor = document.querySelector("#fecha6").value;        // "2026-12-25", o "" si está vacía
  const salida = document.querySelector("#salida6a");

  if (valor === "") {
    salida.textContent = "Elige una fecha.";
    return;
  }

  // Ya está hecho: de "2026-12-25" a un Date. Fíjate en el mes - 1: el mes va de 0 a 11
  const [anio, mes, dia] = valor.split("-").map(Number);
  const fecha = new Date(anio, mes - 1, dia);


  const dias = diasHasta(fecha);
    const nombreFecha = fecha.toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  if (dias > 0) {
    salida.textContent = `Faltan ${dias} ${dias === 1 ? "día" : "días"}: será ${nombreFecha}.`;
  } else if (dias === 0) {
    salida.textContent = `Es hoy: ${nombreFecha}.`;
  } else {
    const pasados = Math.abs(dias);
    salida.textContent = `Fue hace ${pasados} ${pasados === 1 ? "día" : "días"}: fue ${nombreFecha}.`;
  }
  console.log("Ejercicio 6: días hasta", valor, "→", dias);
}

function iniciales(nombreCompleto) {
    return nombreCompleto
    .trim()
    .split(" ")
    .filter((palabra) => palabra !== "")
    .map((palabra) => palabra[0].toUpperCase())
    .join("");
}


function crearUsuario(nombreCompleto) {
  const numero = Math.floor(Math.random() * 1000);
  return iniciales(nombreCompleto).toLowerCase() + String(numero).padStart(3, "0");

}

function mostrarIniciales() {
  const nombre = document.querySelector("#nombre6").value;
  const salida = document.querySelector("#salida6b");
 
  if (nombre.trim() === "") {
    salida.textContent = "Escribe un nombre completo.";
    return;
  }
 
  salida.textContent = `Iniciales: ${iniciales(nombre)} · usuario: ${crearUsuario(nombre)}`;
  console.log("Ejercicio 6: iniciales →", iniciales(nombre));
}