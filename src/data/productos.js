// Catálogo de la tienda del mini proyecto "Carrito".
export const PRODUCTOS = [
  { id: 'teclado', nombre: 'Teclado mecánico', precio: 79.9, emoji: '⌨️', color: 'hooks' },
  { id: 'raton', nombre: 'Ratón inalámbrico', precio: 29.5, emoji: '🖱️', color: 'aprende' },
  { id: 'cascos', nombre: 'Cascos con micro', precio: 59, emoji: '🎧', color: 'css' },
  { id: 'taza', nombre: 'Taza "useCoffee()"', precio: 12.9, emoji: '☕', color: 'js' },
];

export const formatearEuros = (n) =>
  n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });
