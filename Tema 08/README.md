# Tarea 8 · Formulario de inscripción

**Autor:** Miguel Ángel Fernández Vega · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Formulario de inscripción a las «Jornadas de Desarrollo Web 2026» (`index.html`) y una segunda página, `recibido.html`, que muestra lo que llega por GET. Para probarlo: abrir la carpeta en VS Code, pulsar **Go Live** y usar el formulario con la consola abierta (F12).

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="El formulario vacío con mi nombre en la navbar" width="600">

El formulario completo, con mi nombre en la navbar y sus dos `fieldset`: «Tus datos» y «Tu inscripción».

### b) Ejercicio 2: el mensaje del navegador

<img src="capturas/b-ej2-navegador.png" alt="El mensaje del navegador sobre un campo" width="600">

Con los campos vacíos, el navegador bloquea el envío y avisa en el primer campo obligatorio con su propio mensaje. Al quitar el `required` desde F12 y enviar, el formulario se envió igual con el campo vacío: la validación del navegador vive en mi equipo y se puede saltar, por eso el servidor tiene que validar siempre.

### c) Ejercicio 3: lo que llega por GET

<img src="capturas/c-ej3-recibido.png" alt="recibido.html con los datos en la URL y en una tabla" width="600">

En la barra de direcciones se ve la URL con el `?` y los pares `name=valor` separados por `&`; las tildes y los espacios van codificados (`%C3%AD`). Solo viajan los campos con `name`: «Repite el correo» no llega porque `email2` no tiene `name`, y la casilla de condiciones solo llega si está marcada. Una contraseña nunca se manda por GET porque quedaría visible en la barra de direcciones, el historial y los registros del servidor.

### d) Ejercicio 4: los errores, junto a cada campo

![Los errores debajo de cada campo](capturas/d-ej4-errores.png)

Cada error aparece debajo de su campo con las clases de Bootstrap. El texto lo decide `mensajeDe()` según `validity`: `valueMissing` usa el objeto `OBLIGATORIOS`, `typeMismatch` avisa de un correo mal escrito, `tooShort` pide un mínimo de caracteres, `patternMismatch` y los de rango usan el `title` del campo, y `customError` muestra el mensaje de `setCustomValidity`.

### e) Ejercicios 5 y 6: eventos y resumen

<img src="capturas/e-ej5-ej6.png" alt="El contador, el nivel, los correos que no coinciden y el resumen" width="600">

El contador de caracteres y el nivel se actualizan en directo con el evento `input`. Los dos correos distintos muestran «Los dos correos no coinciden.» (con `setCustomValidity`) y el resumen, sacado con `new FormData(form)`, lista los datos que se enviarían.

## Reflexión

Validar con JavaScript me permite decidir cómo y cuándo se enseña el error: un mensaje propio junto a cada campo, con las clases de Bootstrap, en lugar de la burbuja del navegador, que cambia de un navegador a otro. También puedo reaccionar en directo, haciendo que el error desaparezca al corregir, y comprobar cosas que HTML no sabe, como que dos correos coincidan. Aun así, ni la validación del navegador ni la de JavaScript bastan: las dos se ejecutan en el equipo del usuario y cualquiera puede saltárselas quitando un `required` con F12, desactivando JavaScript o enviando la petición a mano. Por eso el servidor tiene que volver a validar siempre. Si el manejador del `submit` es una flecha, `this` no es el formulario sino `window`, porque las flechas no tienen `this` propio; por eso uso `e.target`.

## Fuentes

- [Validación de restricciones (MDN)](https://developer.mozilla.org/es/docs/Web/HTML/Constraint_validation)
- [URLSearchParams (MDN)](https://developer.mozilla.org/es/docs/Web/API/URLSearchParams)
- [FormData (MDN)](https://developer.mozilla.org/es/docs/Web/API/FormData)
- [Validación de formularios en Bootstrap 5.3](https://getbootstrap.com/docs/5.3/forms/validation/)

## Uso de IA

He usado Claude (Anthropic) para ayudarme a completar los `TODO` de `app.js` y `recibido.js`, para rellenar `index.html` y `recibido.html` siguiendo el enunciado y para redactar un borrador de este README. Después lo he leído, lo he probado en el navegador con la consola abierta y he adaptado los textos a mis capturas.