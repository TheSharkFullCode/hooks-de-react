import { Home } from 'lucide-react';
import { Ilustracion } from '../../components/ui/Ilustracion';
import c from '../../components/ui/Controles.module.css';
import styles from './NotFoundPage.module.css';

export function NotFoundPage({ onNavegar }) {
  return (
    <article className={styles.page} data-color="aprende">
      <Ilustracion id="perdido" className={styles.ilustracion} />
      <h1 className={styles.codigo}>404</h1>
      <p className={styles.texto}>Este enlace se ha soltado del gancho. La página que buscas no existe.</p>
      <button type="button" className={c.btn} onClick={() => onNavegar('/aprende')}>
        <Home size={16} /> Volver al inicio
      </button>
    </article>
  );
}
