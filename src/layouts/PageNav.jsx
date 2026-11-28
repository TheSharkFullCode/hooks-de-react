import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SECCIONES } from '../config/secciones';
import styles from './PageNav.module.css';

// Enlaces "anterior / siguiente" entre secciones, en el orden de SECCIONES
export function PageNav({ seccion, onNavegar }) {
  const i = SECCIONES.findIndex((s) => s.id === seccion);
  const anterior = SECCIONES[i - 1];
  const siguiente = SECCIONES[i + 1];

  return (
    <nav className={styles.nav} aria-label="Sección anterior y siguiente">
      {anterior ? (
        <button type="button" data-color={anterior.color} className={styles.card} onClick={() => onNavegar(anterior.ruta)}>
          <span className={styles.label}>
            <ArrowLeft size={14} /> Anterior
          </span>
          <span className={styles.titulo}>{anterior.titulo}</span>
        </button>
      ) : (
        <span />
      )}
      {siguiente && (
        <button
          type="button"
          data-color={siguiente.color}
          className={`${styles.card} ${styles.derecha}`}
          onClick={() => onNavegar(siguiente.ruta)}
        >
          <span className={styles.label}>
            Siguiente <ArrowRight size={14} />
          </span>
          <span className={styles.titulo}>{siguiente.titulo}</span>
        </button>
      )}
    </nav>
  );
}
