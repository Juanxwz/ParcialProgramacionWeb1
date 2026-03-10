function cambiarTexto() {

    document.getElementByID("descripcion").innerHTML = "Ahora estás viendo nuestras ofertas!"

}

function modoOscuro() {

    document.body.style.backgroundColor = "black"
    document.body.style.color = "white"

}

let carrito = 0

function agregarCarrito() {

    carrito++
    console.log("Productos en carrito: " + carrito)

}

function enviarFormulario() {

    let nombre = document.getElementById("nombre").value
    let correo = document.getElementById("correo").value
    let edad = document.getElementById("edad").value
    let genero = document.getElementById("genero").value
    let numero = document.getElementById("nombre").value

    if (nombre == "") {
        alert("El nombre es obligatorio")
    }

    if (correo == "") {
        alert("introduzca una direccion de correo valida")
    }

    if(edad == "") {
        alert("introduzca un valor valido")
    }

    console.log("Formulario enviado")

}