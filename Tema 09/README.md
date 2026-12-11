# Tarea 9 · Laboratorio de eventos

**Autor:** Miguel Ángel Fernández Vega · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Laboratorio con seis ejercicios sobre eventos, expresiones regulares y cookies. Se abre la carpeta en VS Code, se pulsa **Go Live** y se prueba con la consola abierta (F12).

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="La página recién cargada con mi nombre en la navbar" width="600">

La página al cargar, con mi nombre en la navbar y sin preferencias guardadas.

### b) Ejercicios 1 y 2: formas de enganchar un evento y teclado

<img src="capturas/b-ej1-ej2.png" alt="El registro de los cuatro botones y las teclas pulsadas" width="600">

Con `.onclick` sale una línea porque es una propiedad que solo guarda una función: la segunda sustituye a la primera. `addEventListener` acumula las dos y salen dos líneas. `e.key` es el carácter escrito (`A`) y `e.code` la tecla física (`KeyA`). En la casilla de cifras, `preventDefault()` impide que se escriba el carácter.

### c) Ejercicios 3 y 4: captura, burbujeo y delegación

<img src="capturas/c-ej3-ej4.png" alt="El orden de los manejadores al pulsar en interior y la lista de ideas" width="600">

Primero va la captura (exterior, medio, interior) y después el burbujeo (interior, medio), donde `stopPropagation()` lo detiene. `target` es la caja pulsada y `currentTarget` la que está atendiendo el evento. Las ideas nuevas responden porque el manejador está en la lista y el clic sube hasta ella.

### d) Ejercicio 5: expresiones regulares

<img src="capturas/d-ej5-regex.png" alt="Los cinco campos comprobados y el texto con los teléfonos ocultos" width="600">

`53000` falla porque las provincias llegan hasta la 52, y `1234 ABC` porque la A es una vocal. `^` y `$` obligan a que todo el texto cumpla la expresión. Sin la `g` solo se ocultaría el primer teléfono y se contaría uno.

### e) Ejercicio 6: preferencias en cookies

<img src="capturas/e-ej6-cookies.png" alt="La página en tema oscuro con el saludo leído de las cookies" width="600">

En `document.cookie` están `nombre` y `tema`. `max-age` es la duración en segundos (30 días), `path=/` la hace válida en todo el sitio y `SameSite=Lax` limita su envío desde otros sitios. Se borran escribiéndolas con `max-age=0` y el mismo `path`.

## Reflexión

La delegación se apoya en el burbujeo: el evento sube desde el elemento pulsado hasta su contenedor, así que basta un manejador en el padre. Se escribe menos código y funciona también con los elementos creados después. Validar en el navegador ayuda al usuario, pero no basta, porque se puede saltar desde la consola o enviando la petición directamente: el servidor tiene que volver a comprobarlo. En una cookie guardaría preferencias, como el tema o el nombre. Nunca guardaría contraseñas ni datos bancarios.

## Fuentes

- [MDN: addEventListener](https://developer.mozilla.org/es/docs/Web/API/EventTarget/addEventListener)
- [MDN: Event bubbling](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling)
- [MDN: Expresiones regulares](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Regular_expressions)
- [MDN: document.cookie](https://developer.mozilla.org/es/docs/Web/API/Document/cookie)

## Uso de IA

He usado Claude para ayudarme completar el código, entender errores y redactar las explicaciones de este README. Después he probado cada ejercicio en el navegador.