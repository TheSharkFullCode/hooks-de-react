import { useSyncExternalStore } from 'react';
import { SECCION_INICIAL } from '../config/secciones';

// La ruta vive en el # de la URL: #/hooks/useEffect
// Así cada sección y cada hook tienen su enlace propio, sin React Router.
const suscribirse = (avisar) => {
  window.addEventListener('hashchange', avisar);
  return () => window.removeEventListener('hashchange', avisar);
};

const leerHash = () => window.location.hash;

export function useHashRoute() {
  const hash = useSyncExternalStore(suscribirse, leerHash);
  const [seccion = SECCION_INICIAL, parametro = null] = hash
    .replace(/^#\/?/, '')
    .split('/')
    .filter(Boolean)
    .map(decodeURIComponent);

  const navegar = (ruta) => {
    window.location.hash = ruta;
  };

  return { seccion, parametro, navegar };
}
