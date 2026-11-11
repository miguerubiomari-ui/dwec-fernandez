# Tarea 7 · Funciones, flechas y clases

**Autor:** Miguel Ángel Fernández Vega · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Esta carpeta contiene la página «Funciones, flechas y clases», con seis ejercicios de JavaScript: un cálculo de precios, callbacks con flecha sobre un array de películas, mi propia versión de `map`, dos contadores con closure, clases de alumnos y utilidades de fechas y textos. Para probarla, abro la carpeta en VS Code, pulso **Go Live** y uso los botones con la consola abierta (F12).

## Capturas

### a) La página recién cargada

<img src="capturas/Captura 1.png" alt="La página recién cargada con mi nombre en la navbar" width="600">

Nada más cargar la página se ve mi nombre en la navbar y los dos alumnos de partida, Lucía Martín (`Alumno`) y Marcos Ruiz (`AlumnoFCT`, en prácticas en TecnoSur), con su media y la etiqueta FCT en el segundo.

### b) Ejercicios 1 y 2: el precio y las películas

<img src="capturas/Capturas 2.png" alt="El desglose del precio y una lista de películas" width="600">

`calcularPrecio()` solo calcula y devuelve el resultado con `return`: resta el descuento a la base y después suma el IVA. `mostrarPrecio()` es la que lee el formulario, valida y pinta el desglose. Si el descuento está vacío no paso el tercer argumento, así se usa el valor por defecto (0). Junto a ese cálculo se ve uno de los botones de las películas.

### c) Ejercicios 3 y 4: tu callback y los contadores

![El resultado de transformar y los dos contadores](capturas/Captura 3.png)

`transformar()` recorre la lista con `for...of`, llama a `operacion` con cada elemento y guarda el resultado en un array nuevo, por eso `numeros` no cambia. Cada contador lleva su propia cuenta porque cada llamada a `crearContador()` crea su propia variable `cuenta`, que la función devuelta recuerda: eso es un closure. Si escribo `cuenta` en la consola sale `ReferenceError: cuenta is not defined`, porque es local a `crearContador` y solo la ven las funciones creadas dentro de ella.

### d) Ejercicio 5: los alumnos

![Las tarjetas de los alumnos](capturas/Captura 4.png)

Se ven los dos alumnos de partida y los que he creado con el formulario. En `crearAlumno()`, si la casilla de empresa está vacía se crea un `Alumno` con `new`; si tiene texto, un `AlumnoFCT`. Las notas se separan con `split(",")`, se convierten con `map` y, si alguna no es válida (`some`), se muestra el error y no se crea nada.

### e) Ejercicio 6: fechas y textos

![Los días que faltan para una fecha y unas iniciales](capturas/Captura 6.png)

Probé con el 25/12/2026: el 11 de noviembre de 2026 salen 44 días y el nombre «viernes, 25 de diciembre de 2026». Redondeo con `Math.round` porque, con el cambio de hora, un día puede durar 23 o 25 horas y la resta de fechas no siempre da un número entero. En el otro cuadro, `iniciales()` funciona también con espacios dobles gracias al `filter`.

## Reflexión

Pasar un callback de `function` a flecha lo hace más corto y legible: en `peliculas.filter((pelicula) => pelicula.duracion > 120)` desaparecen la palabra `function`, las llaves y el `return`. Cuando el cuerpo es una sola expresión, la flecha devuelve su valor sola. El `return` hace falta en cuanto uso llaves, es decir, cuando hay varias instrucciones: la función que devuelve `crearContador` lleva llaves porque primero suma `paso` a `cuenta` y después tiene que devolverla. Un método de clase no se escribe con flecha porque la flecha no tiene su propio `this`, lo toma del lugar donde está escrita. En `media()` necesito que `this` sea el alumno para leer `this.notas`, así que uso la forma corta `media() { ... }`. Las flechas las reservo para los callbacks, como el `reduce` que está dentro de `media()`.

## Fuentes

- [Funciones flecha, MDN](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Functions/Arrow_functions)
- [Closures, MDN](https://developer.mozilla.org/es/docs/Web/JavaScript/Closures)
- [Clases, MDN](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Classes)
- Apuntes del Tema 7, Funciones y objetos (Diego Rodero Pulido)

## Uso de IA

He usado Claude (Anthropic) para orientarme con los TODO de la plantilla: me explicó cómo plantear cada ejercicio y me dio una primera versión comentada de `app.js`. Después  la revisé línea a línea, corregí a mano los errores que me señaló (nombres mal escritos, `id` que no coincidían con el HTML, callbacks que faltaban por pasar a flecha) y la probé en el navegador con la consola abierta. Las capturas son mías y están hechas en mi equipo, y el texto de este README lo he revisado para que corresponda a lo que hace mi código.