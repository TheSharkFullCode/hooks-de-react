// Catálogo de ilustraciones: las páginas piden una por su id,
// nunca escriben la ruta de la imagen a mano.
import aprende from '../assets/ilustraciones/aprende.svg';
import hooks from '../assets/ilustraciones/hooks.svg';
import css from '../assets/ilustraciones/css.svg';
import js from '../assets/ilustraciones/js.svg';
import proyectos from '../assets/ilustraciones/proyectos.svg';
import perdido from '../assets/ilustraciones/perdido.svg';

export const ILUSTRACIONES = {
  aprende: { src: aprende, alt: 'Ventana de navegador con componentes de colores y órbitas de React' },
  hooks: { src: hooks, alt: 'Ganchos conectados entre sí como piezas de un circuito' },
  css: { src: css, alt: 'Capas de tarjetas de colores apiladas con una paleta' },
  js: { src: js, alt: 'Llaves de código y cajas de un array transformándose' },
  proyectos: { src: proyectos, alt: 'Cohete despegando junto a una lista de tareas y un carrito' },
  perdido: { src: perdido, alt: 'Un enlace roto flotando en el espacio' },
};
