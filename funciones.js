/*
    const:
    Significa que vamos a crear una variable cuyo valor de referencia no será reemplazado después.

    btnBienvenida:
    Es el nombre que nosotros le damos a esa variable para identificar el botón en el código.

    document:
    Significa "el documento HTML completo" que está abierto en el navegador.

    getElementById("btnBienvenida"):
    Significa "busca dentro del HTML el elemento que tenga exactamente el id llamado btnBienvenida".

    En conjunto, esta línea significa:
    "Guarda en la variable btnBienvenida el elemento del HTML cuyo id es btnBienvenida".
*/
const btnBienvenida = document.getElementById("btnBienvenida");

/*
    formulario:
    Es el nombre de la variable donde vamos a guardar el formulario completo.

    getElementById("formularioContacto"):
    Significa que JavaScript buscará el elemento HTML identificado con ese id.

    En conjunto, esta línea significa:
    "Guarda en la variable formulario el formulario principal de contacto".
*/
const formulario = document.getElementById("formularioContacto");

/*
    nombre:
    Es el nombre de la variable que representará el campo de texto del nombre.

    getElementById("nombre"):
    Significa que se va a tomar el elemento HTML cuyo id es nombre.

    En conjunto:
    "Guarda en la variable nombre el campo donde el usuario escribe su nombre".
*/
const nombre = document.getElementById("nombre");

/*
    correo:
    Es la variable que representará el campo donde el usuario escribe el correo.

    En conjunto:
    "Guarda en la variable correo el campo del formulario identificado como correo".
*/
const correo = document.getElementById("correo");

/*
    mensaje:
    Es la variable que representará el campo o área de texto donde el usuario escribe su mensaje.

    En conjunto:
    "Guarda en la variable mensaje el elemento del HTML cuyo id es mensaje".
*/
const mensaje = document.getElementById("mensaje");

/*
    respuestaFormulario:
    Es la variable que usaremos para mostrar mensajes al usuario dentro de la página.

    En conjunto:
    "Guarda en la variable respuestaFormulario el elemento donde aparecerán mensajes de error o éxito".
*/
const respuestaFormulario = document.getElementById("respuestaFormulario");

/*
    btnBienvenida.addEventListener(...)

    addEventListener:
    Significa "agregar un escuchador de eventos".
    Es decir, JavaScript queda atento a que ocurra una acción sobre ese elemento.

    "click":
    Es el nombre del evento que queremos escuchar.
    Significa que la acción ocurrirá cuando el usuario haga clic.

    function () { ... }:
    Significa "cuando ocurra ese evento, ejecuta este bloque de código".

    En conjunto, este bloque significa:
    "Cuando el usuario haga clic en el botón de bienvenida, ejecuta la función que está adentro".
*/
btnBienvenida.addEventListener("click", function () {
    /*
        alert(...):
        Significa mostrar una ventana emergente del navegador con un mensaje.

        El texto entre comillas es el contenido que verá el usuario.

        Esta línea significa:
        "Muestra un saludo emergente cuando el usuario haga clic en el botón".
    */
    alert("¡Bienvenido! Gracias por visitar nuestro sitio web rural.");
});

/*
    formulario.addEventListener("submit", function (evento) { ... })

    "submit":
    Es el evento que ocurre cuando el usuario intenta enviar un formulario.

    function (evento):
    Significa que esta función recibirá un objeto llamado evento.
    Ese objeto contiene información sobre lo que está pasando en ese momento.

    En conjunto, este bloque significa:
    "Cuando el usuario intente enviar el formulario, ejecuta esta función de validación".
*/
formulario.addEventListener("submit", function (evento) {
    /*
        evento.preventDefault();

        evento:
        Representa el evento actual, en este caso el envío del formulario.

        preventDefault():
        Significa "evita el comportamiento predeterminado".

        En un formulario, el comportamiento predeterminado suele ser:
        enviar los datos y recargar la página.

        Esta línea significa:
        "No permitas que el formulario se envíe todavía; primero voy a revisar los datos".
    */
    evento.preventDefault();

    /*
        if ( ... ) { ... }

        if:
        Significa "si se cumple esta condición".

        nombre.value:
        Significa "el valor que el usuario escribió en el campo nombre".

        trim():
        Significa "quitar espacios vacíos al inicio y al final del texto".

        === "":
        Significa "es exactamente una cadena vacía", es decir, no tiene contenido real.

        ||:
        Significa "o". Basta con que una de las condiciones sea verdadera.

        En conjunto, esta condición significa:
        "Si el nombre está vacío, o el correo está vacío, o el mensaje está vacío, entra en este bloque".
    */
    if (
        nombre.value.trim() === "" ||
        correo.value.trim() === "" ||
        mensaje.value.trim() === ""
    ) {
        /*
            respuestaFormulario.textContent = "...";

            textContent:
            Significa "el texto interno" que tendrá ese elemento HTML.

            Esta línea significa:
            "Escribe dentro del elemento respuestaFormulario el mensaje indicado".
        */
        respuestaFormulario.textContent = "Por favor, completa todos los campos.";

        /*
            respuestaFormulario.style.color = "red";

            style:
            Significa que vamos a modificar estilos desde JavaScript.

            color:
            Significa el color del texto.

            "red":
            Es el valor del color en inglés, usado por CSS y JavaScript.

            Esta línea significa:
            "Haz que el mensaje mostrado aparezca en color rojo".
        */
        respuestaFormulario.style.color = "red";

        /*
            return;

            Significa "termina aquí la función actual".
            Todo lo que esté después ya no se ejecutará en este caso.

            Esta línea significa:
            "Como faltan datos, detén la validación aquí mismo".
        */
        return;
    }

    /*
        if (!correo.value.includes("@") || !correo.value.includes(".")) { ... }

        ! :
        Significa negación, es decir, "no".

        correo.value:
        Significa el texto que el usuario escribió en el campo correo.

        includes("@"):
        Significa "contiene el carácter @".

        includes("."):
        Significa "contiene un punto".

        ||:
        Significa "o".

        En conjunto, esta condición significa:
        "Si el correo NO contiene @, o NO contiene un punto, entonces no lo consideres válido".
    */
    if (!correo.value.includes("@") || !correo.value.includes(".")) {
        /*
            Esta línea significa:
            "Muestra al usuario un mensaje indicando que el correo no tiene un formato aceptable".
        */
        respuestaFormulario.textContent = "Por favor, escribe un correo válido.";

        /*
            Esta línea significa:
            "Haz que el mensaje de error del correo también aparezca en rojo".
        */
        respuestaFormulario.style.color = "red";

        /*
            Esta línea significa:
            "Detén aquí la función porque el correo no pasó la validación".
        */
        return;
    }

    /*
        Si el programa llegó hasta aquí, significa que:
        - ningún campo está vacío
        - el correo contiene @
        - el correo contiene punto

        Entonces ya se puede mostrar un mensaje de éxito.
    */

    /*
        Esta línea significa:
        "Escribe dentro del elemento respuestaFormulario un mensaje que indique que el formulario fue aceptado".
    */
    respuestaFormulario.textContent = "Formulario enviado correctamente.";

    /*
        Esta línea significa:
        "Cambia el color del mensaje a verde para representar éxito".
    */
    respuestaFormulario.style.color = "green";

    /*
        formulario.reset();

        reset():
        Significa "volver el formulario a su estado inicial".

        Eso quiere decir:
        - borra lo que el usuario escribió
        - deja los campos vacíos otra vez

        Esta línea significa:
        "Limpia el formulario después de que la validación fue correcta".
    */
    formulario.reset();
});