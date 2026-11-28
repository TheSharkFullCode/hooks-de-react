// Índice del buscador Ctrl+K. Se genera solo a partir de las secciones
// y del catálogo de hooks: si añades un hook, aparece aquí sin tocar nada.
import { SECCIONES } from '../config/secciones';
import { colorDeCategoria } from '../config/categorias';
import { HOOKS_DATA } from './hooksData';

const TEMAS = [
  { titulo: 'Las 2 reglas de los Hooks', ruta: '/aprende', etiqueta: 'Teoría', color: 'aprende' },
  { titulo: 'Tu primer componente con useState', ruta: '/aprende', etiqueta: 'Teoría', color: 'aprende' },
  { titulo: 'Boton.module.css: variantes con clases locales', ruta: '/css-modules', etiqueta: 'Estilos', color: 'css' },
  { titulo: 'Arrays: map, filter, reduce, find y sort', ruta: '/js-esencial', etiqueta: 'JavaScript', color: 'js' },
  { titulo: 'Strings: trim, toLowerCase, split', ruta: '/js-esencial', etiqueta: 'JavaScript', color: 'js' },
  { titulo: 'Variables CSS dinámicas desde React', ruta: '/js-esencial', etiqueta: 'JavaScript', color: 'js' },
  { titulo: 'Lista de tareas con useLocalStorage', ruta: '/proyectos', etiqueta: 'Proyecto', color: 'proyectos' },
  { titulo: 'Carrito de la compra con useReducer', ruta: '/proyectos', etiqueta: 'Proyecto', color: 'proyectos' },
  { titulo: 'Editor del color de marca', ruta: '/proyectos', etiqueta: 'Proyecto', color: 'proyectos' },
];

export const INDICE_BUSQUEDA = [
  ...SECCIONES.map((s) => ({ titulo: s.titulo, ruta: s.ruta, etiqueta: 'Sección', color: s.color })),
  ...HOOKS_DATA.map((h) => ({
    titulo: `${h.name} — ${h.summary}`,
    ruta: `/hooks/${h.id}`,
    etiqueta: h.category,
    color: colorDeCategoria(h.category),
  })),
  ...TEMAS,
].map((item, i) => ({ ...item, id: `${item.ruta}-${i}` }));
