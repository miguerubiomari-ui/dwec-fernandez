/*
  Tarea 8 · DWEC · Miguel Ángel Fernández Vega
  recibido.html: lee lo que ha llegado por GET y lo pinta en la tabla.
  En una web real esto lo haría el servidor; aquí lo hacemos en el navegador para verlo.
*/

console.log("recibido.js cargado");

// location.search es la parte de la URL desde el ?, por ejemplo "?nombre=Luc%C3%ADa&taller=html"
console.log("Ha llegado:", location.search);

// URLSearchParams la separa en pares nombre → valor y decodifica las tildes y los espacios.
const parametros = new URLSearchParams(location.search);
console.log("nombre =", parametros.get("nombre"));

const consulta = document.querySelector("#consulta");
const datos = document.querySelector("#datos");

// La consulta tal cual viaja en la URL (o «(nada)» si no ha llegado nada)
consulta.textContent = location.search === "" ? "(nada)" : location.search;

// Una fila por cada dato: el campo en un <th> y el valor en un <td>
let total = 0;
for (const [campo, valor] of parametros) {
  const fila = document.createElement("tr");

  const th = document.createElement("th");
  th.textContent = campo;

  const td = document.createElement("td");
  td.textContent = valor;

  fila.append(th, td);
  datos.append(fila);
  total++;
  console.log(`Fila añadida: ${campo} = ${valor}`);
}

// Si no ha llegado ningún dato, un aviso dentro de la tabla
if (total === 0) {
  console.log("No ha llegado ningún dato");
  const fila = document.createElement("tr");
  const td = document.createElement("td");
  td.colSpan = 2;
  td.classList.add("text-center", "text-muted");
  td.textContent = "No ha llegado ningún dato. Rellena el formulario y envíalo desde index.html.";
  fila.append(td);
  datos.append(fila);
}