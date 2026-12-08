function calcularTotal(precio, descuento) {
  if (precio < 0) {
    throw new Error("El precio no puede ser negativo");
  }
  return precio - descuento;
}



function calcularPrecioFinal(precio, tipoCliente){
  if(tipoCliente == "estudiante"){
    const precioConDescuento= precio - (precio* 0.15);
    return precioConDescuento;
  }
  return precio;

}

module.exports = { calcularTotal, calcularPrecioFinal };
