import { useSyncExternalStore } from 'react';
import c from '../../../components/ui/Controles.module.css';

// Store externo a React: el tamaño de la ventana del navegador
const suscribirse = (avisar) => {
  window.addEventListener('resize', avisar);
  window.addEventListener('online', avisar);
  window.addEventListener('offline', avisar);
  return () => {
    window.removeEventListener('resize', avisar);
    window.removeEventListener('online', avisar);
    window.removeEventListener('offline', avisar);
  };
};

const tipoDePantalla = (ancho) => (ancho < 640 ? '📱 móvil' : ancho < 1100 ? '📟 tablet' : '🖥️ escritorio');

export function DemoUseSyncExternalStore() {
  const ancho = useSyncExternalStore(suscribirse, () => window.innerWidth);
  const enLinea = useSyncExternalStore(suscribirse, () => navigator.onLine);

  return (
    <div className={c.stack}>
      <div className={c.row}>
        <span className={c.valorGrande}>{ancho}px</span>
        <span className={c.salida}>{tipoDePantalla(ancho)}</span>
        <span className={enLinea ? c.ok : c.error}>{enLinea ? '● En línea' : '● Sin conexión'}</span>
      </div>
      <p className={c.nota}>Cambia el tamaño de la ventana: el número se actualiza sin ningún useEffect.</p>
    </div>
  );
}
