// Fuente de verdad de la navegación: de aquí salen el menú superior,
// el menú lateral, el buscador, los enlaces anterior/siguiente y el pie.
export const SECCIONES = [
  {
    id: 'aprende',
    ilustracion: 'aprende',
    ruta: '/aprende',
    etiqueta: 'Aprende',
    titulo: 'Inicio rápido: React 19 y Hooks',
    grupo: 'Introducción',
    color: 'aprende',
    resumen: 'Qué es React, qué son los hooks y sus 2 reglas de oro.',
  },
  {
    id: 'hooks',
    ilustracion: 'hooks',
    ruta: '/hooks',
    etiqueta: 'Hooks',
    titulo: 'Los 20 Hooks de React 19',
    grupo: 'Introducción',
    color: 'hooks',
    resumen: 'Firma, teoría, código y una demo en vivo de cada hook.',
  },
  {
    id: 'css-modules',
    ilustracion: 'css',
    ruta: '/css-modules',
    etiqueta: 'CSS Modules',
    titulo: 'Componentes con CSS Modules',
    grupo: 'Estilos y arquitectura',
    color: 'css',
    resumen: 'Estilos locales sin colisiones con *.module.css.',
  },
  {
    id: 'js-esencial',
    ilustracion: 'js',
    ruta: '/js-esencial',
    etiqueta: 'JS Esencial',
    titulo: 'JavaScript esencial para React',
    grupo: 'JavaScript esencial',
    color: 'js',
    resumen: 'map, filter, reduce, strings y variables CSS dinámicas.',
  },
  {
    id: 'proyectos',
    ilustracion: 'proyectos',
    ruta: '/proyectos',
    etiqueta: 'Proyectos',
    titulo: 'Mini proyectos con Hooks',
    grupo: 'Práctica',
    color: 'proyectos',
    resumen: 'Tareas, carrito y editor de color que se guardan solos.',
  },
];

export const SECCION_INICIAL = SECCIONES[0].id;

export const buscarSeccion = (id) => SECCIONES.find((s) => s.id === id);

export const GRUPOS = [...new Set(SECCIONES.map((s) => s.grupo))].map((grupo) => ({
  titulo: grupo,
  secciones: SECCIONES.filter((s) => s.grupo === grupo),
}));
