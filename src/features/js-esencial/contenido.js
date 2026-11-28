// Textos y código de ejemplo de la página JS Esencial
export const CODIGO_MAP = `{usuarios
  .filter(u => u.role === 'Frontend')
  .map(u => (
    <li key={u.id}>{u.name} — {u.score} pts</li>
  ))}`;

export const METODOS_ARRAY = [
  { metodo: '.map()', uso: 'transforma cada elemento (pintar listas, actualizar uno).' },
  { metodo: '.filter()', uso: 'se queda con los que cumplen una condición (buscar, borrar).' },
  { metodo: '.find()', uso: 'devuelve el primero que coincide (buscar por id).' },
  { metodo: '.reduce()', uso: 'acumula un valor (total de un carrito, una media).' },
  { metodo: '[...arr].sort()', uso: 'ordena SIN mutar el array original.' },
];

export const COLORES_TARJETA = ['#7c3aed', '#0891b2', '#db2777', '#d97706', '#059669'];
