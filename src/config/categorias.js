// Cada categoría de hook tiene su color (ver src/styles/colores.css).
export const COLOR_CATEGORIA = {
  Todos: 'hooks',
  Estado: 'estado',
  Contexto: 'contexto',
  Referencias: 'referencias',
  Efectos: 'efectos',
  Rendimiento: 'rendimiento',
  'React 19': 'react19',
  Utilidad: 'utilidad',
  'Custom Hooks': 'custom',
};

export const colorDeCategoria = (categoria) => COLOR_CATEGORIA[categoria] ?? 'hooks';
