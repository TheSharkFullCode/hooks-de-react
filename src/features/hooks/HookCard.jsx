import { ArrowUpRight } from 'lucide-react';
import { colorDeCategoria } from '../../config/categorias';
import { Badge } from '../../components/ui/Badge';
import styles from './HookCard.module.css';

export function HookCard({ hook, onAbrir }) {
  return (
    <button type="button" data-color={colorDeCategoria(hook.category)} className={styles.card} onClick={onAbrir}>
      <span className={styles.cabecera}>
        <span className={styles.categoria}>{hook.category}</span>
        <ArrowUpRight size={18} className={styles.flecha} aria-hidden="true" />
      </span>
      <strong className={styles.nombre}>{hook.name}</strong>
      <span className={styles.resumen}>{hook.summary}</span>
      <span className={styles.pie}>
        <Badge>{hook.badge}</Badge>
        <span className={styles.vivo}>● demo en vivo</span>
      </span>
    </button>
  );
}
