/* Agrego una variable global llamada carrito para iniciarla y usarla. Toma JSON si es que existe en local o la inicializa vacía.
    Mucho más fácil y sencillo que una función, además al ser datos que se cargan se usarán globalmente en esta página si o si.
    Otro beneficio es no tener que usar la funcion para guardar primero en una variable en cada otra funcion que la use.*/
let carrito = JSON.parse(localStorage.getItem("carrito")) || [] 

//--- Funcion que obtiene el carrito del LocalStorage, lo parsea a un array y lo retorna ---//
function obtenerCarrito() 
{
    return;
}

//--- Funcion que guarda el carrito recibido al LocalStorage, previamente transformado a string ---//
function guardarCarrito(carrito) 
{
    console.log(carrito); /* Muestro el carrito como se solicitó */
    localStorage.setItem("carrito", JSON.stringify(carrito)) /* Guardo el carrito parseado por stringify con la clave del mismo nombre */
}

function sumarAlCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    let elementoClickeado = e.target;

    const indice = encontrarIndice(elementoClickeado, "sumar")
    const productoOriginal = encontrarNombreyPrecio(indice) /* Guardo el retorno en un array */

    let productoEncontrado = carrito.find(producto => producto[0].nombre == productoOriginal.nombre) /* Hago un escaneo con find para ver si existe */

    if (productoEncontrado){ /* Verifico si existe. Si no existe, find devuelve undefined, osea falsy */
        productoEncontrado[1].cantidad++ /* Aumento la cantidad al producto encontrado */
    } else {
        carrito.push([{"nombre": productoOriginal.nombre, "precio": productoOriginal.precio}, {"cantidad": 1}]) /* Agrego el producto al carrito y lo inicio con una cantidad de 1 */
    }

    alert(`un/una ${productoOriginal.nombre} fue agregado al carrito.`) /* Alerta solicitada, en decrementar existen 2 versiones para distintas ocasiones, acá no. */
    guardarCarrito(carrito) /* Ejecuto funcion guardar carrito */
}

function restarDelCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    if (carrito == []){
        alert("No hay ningún producto guardado en el carrito")
    } else {
        let elementoClickeado = e.target;

        const indice = encontrarIndice(elementoClickeado, "restar")

        const productoOriginal = encontrarNombreyPrecio(indice) 

        let productoEncontrado = carrito.find(producto => producto[0].nombre == productoOriginal.nombre) 

        if (!productoEncontrado){ /* Primero verifico si no existe así puedo ya colocar la alerta solicitada.*/
            alert(`no hay más ${productoOriginal.nombre} en el carrito.`)/* Alerta como se solicitó */
        } else {
            productoEncontrado[1].cantidad-- /* Decremento la cantidad al producto encontrado */
            alert(`un/una ${productoOriginal.nombre} fue eliminado.`) /* Alerta como se indicó */

            if (productoEncontrado[1].cantidad <= 0){ /* Verifico si luego de decrementar su cantidad este llega a 0 */
            const indice2 = carrito.indexOf(productoEncontrado) /* Busco su indice para eliminarlo con splice */
            carrito.splice(indice2, 1) /* El 1 es para que elimine solo lo que hay en el indice */
            }
        }
        
        guardarCarrito(carrito) 
    }
    
}

//--- [EVENTOS] Asociacion del evento "click" a los botones "+" y "-" con la funcion manejadora del evento ---//
window.addEventListener("DOMContentLoaded", () => 
{
    const botonesSumar = document.querySelectorAll(".btn-sumar-a-carrito");
    const botonesRestar = document.querySelectorAll(".btn-restar-a-carrito");

    botonesSumar.forEach(btn => btn.addEventListener("click", sumarAlCarrito));
    botonesRestar.forEach(btn => btn.addEventListener("click", restarDelCarrito));
});

function encontrarIndice(e, actualizacion){
    const botones = document.querySelectorAll(`.btn-${actualizacion}-a-carrito`) /* Obtengo todos los elementos, elijo el tipo (sumar/restar) */
    let indice;

    botones.forEach((boton, i) =>{ /* Busco el indice que concuerde al botón así reconozco que producto es por indice */
        if (boton === e) {
            indice = i
        }
    })
    return indice; /* Devuelvo el indice */
}

function encontrarNombreyPrecio (indice){
    const productos = document.querySelectorAll(".li-hamburguesa, .li-bebida, .li-tragos") /* Obtengo TODOS los li para iterar con el índice*/
    const producto = productos[indice] /* Encuentro el li que contenga el producto utilizando el índice. */

    
    const nombre = producto.querySelector(".nombre-producto").textContent /* Guardo el nombre del producto para retornar */
    const precio = producto.querySelector(".precio-producto").textContent /* Guardo el precio del producto para retornar */

    return {"nombre": nombre, "precio": precio}
}