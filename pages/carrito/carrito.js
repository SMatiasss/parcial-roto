/* Lo mismo que en index.html */
let carrito = JSON.parse(localStorage.getItem("carrito")) || []

function obtenerCarrito() 
{
    return ;
}

function cargarProductosCarrito() 
{
    let tabla = document.getElementById("tabla-carrito");
    let valorFinal = document.getElementById("valor-final")
    let total = 0;

    tabla.innerHTML = `
    <tr class="fila-header-carrito">
        <td class="celda-header-tabla-carrito">Nombre del producto</td>
        <td class="celda-header-tabla-carrito">Cantidad</td>
        <td class="celda-header-tabla-carrito">Precio unitario</td>
    </tr>
    `
    if (carrito != []) {
        carrito.forEach(producto=> {
        tabla.innerHTML += `
        <tr>
            <td>${producto[0].nombre}</td>
            <td>${producto[1].cantidad}</td>
            <td>${producto[0].precio}</td>
        </tr>
        `
        total += producto[1].cantidad * parseInt(producto[0].precio.slice(1))
        });
        valorFinal.innerHTML = `El valor final a pagar es de: $${total}`
    }
    /* No hice ningún tipo de validación de si es 0 o si hay repetidos porque ya el index.js se encarga de eso. */
    
}

function limpiarCarrito() 
{
    if (carrito != []){
        carrito = []
        guardarCarrito(carrito)
        cargarProductosCarrito()
    }
}

// Asociar evento al botón cuando la página carga
window.addEventListener("DOMContentLoaded", () =>
{
    cargarProductosCarrito();
    document.querySelector(".btn-limpiar-carrito").addEventListener("click", limpiarCarrito);
});

function guardarCarrito(carrito) 
{
    console.log(carrito);
    localStorage.setItem("carrito", JSON.stringify(carrito))
    
}