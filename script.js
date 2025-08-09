// Declaramos las variables
const productos = [
  { nombre: "Laptop", precio: 1000 },
  { nombre: "Smartphone", precio: 600 },
  { nombre: "Tablet", precio: 300 },
];

let carrito = [];
let total = 0;

// Función para mostrar productos y seleccionar uno
function mostrarProductos() {
  console.log("Productos disponibles:");
  productos.forEach((prod, index) => {
    console.log(`${index + 1}. ${prod.nombre} - $${prod.precio}`);
  });
  const seleccion = prompt("Ingresa el número del producto que deseas comprar (Cancelar para terminar):\n1 - Laptop\n2 - Smartphone\n3 - Tablet");
  return seleccion;
}

// Función para agregar productos al carrito usando el ciclo while
function agregarProductosConCiclo() {
  let seguirComprando = true;

  while (seguirComprando) {
    const seleccion = mostrarProductos();

    if (seleccion === null) {
      alert("¡Gracias por usar el simulador!");
      break;
    }

    const indexProducto = parseInt(seleccion) - 1;

    if (indexProducto >= 0 && indexProducto < productos.length) {
      const cantidad = prompt(`Ingresa la cantidad de ${productos[indexProducto].nombre} que deseas:`);
      const cantidadNum = parseInt(cantidad);

      if (isNaN(cantidadNum) || cantidadNum <= 0) {
        alert("Elije una cantidad por favor");
        continue;
      }

      const productoSeleccionado = productos[indexProducto];
      carrito.push({ ...productoSeleccionado, cantidad: cantidadNum });
      alert(`${cantidadNum} x ${productoSeleccionado.nombre} agregados al carrito.`);

      seguirComprando = confirm("¿Quieres agregar más productos?");
    } else {
      alert("Elije una cantidad por favor");
    }
  }

  mostrarResumen();
}

// Aca la función para mostrar resumen y total
function mostrarResumen() {
  console.log("Resumen de tu compra:");
  carrito.forEach(item => {
    console.log(`${item.cantidad} x ${item.nombre} - $${item.precio} c/u`);
    total += item.cantidad * item.precio;
  });
  alert(`El total a pagar es: $${total}`);
}

// Llamada inicial para empezar
agregarProductosConCiclo();