// Toda la lógica del carrito en una función pura: (carrito, acción) → carrito nuevo.
// El carrito es un objeto { idProducto: cantidad }.
export function carritoReducer(carrito, accion) {
  const actual = carrito[accion.id] ?? 0;

  switch (accion.type) {
    case 'anadir':
      return { ...carrito, [accion.id]: actual + 1 };
    case 'quitar': {
      if (actual <= 1) {
        const resto = { ...carrito };
        delete resto[accion.id];
        return resto;
      }
      return { ...carrito, [accion.id]: actual - 1 };
    }
    case 'vaciar':
      return {};
    default:
      return carrito;
  }
}

export const leerCarrito = () => {
  try {
    return JSON.parse(localStorage.getItem('react-guide-cart')) ?? {};
  } catch {
    return {};
  }
};
