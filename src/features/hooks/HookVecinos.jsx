import { ArrowLeft, ArrowRight } from 'lucide-react';
import { HOOKS_DATA } from '../../data/hooksData';
import { colorDeCategoria } from '../../config/categorias';
import styles from './HookDetail.module.css';

// Hook anterior y siguiente dentro del catálogo
export function HookVecinos({ indice, onNavegar }) {
  const anterior = HOOKS_DATA[indice - 1];
  const siguiente = HOOKS_DATA[indice + 1];

  return (
    <nav className={styles.vecinos} aria-label="Hook anterior y siguiente">
      {anterior ? (
        <button type="button" data-color={colorDeCategoria(anterior.category)} className={styles.vecino} onClick={() => onNavegar(`/hooks/${anterior.id}`)}>
          <ArrowLeft size={16} /> <code>{anterior.name}</code>
        </button>
      ) : (
        <span />
      )}
      {siguiente && (
        <button type="button" data-color={colorDeCategoria(siguiente.category)} className={styles.vecino} onClick={() => onNavegar(`/hooks/${siguiente.id}`)}>
          <code>{siguiente.name}</code> <ArrowRight size={16} />
        </button>
      )}
    </nav>
  );
}
