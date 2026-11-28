import { Info, Lightbulb, TriangleAlert } from 'lucide-react';
import styles from './Callout.module.css';

const ICONOS = { info: Info, tip: Lightbulb, warning: TriangleAlert };

export function Callout({ type = 'info', title, children }) {
  const Icono = ICONOS[type] ?? Info;

  return (
    <aside className={styles.callout} data-color={type}>
      {title && (
        <div className={styles.title}>
          <span className={styles.icono}>
            <Icono size={16} strokeWidth={2.5} aria-hidden="true" />
          </span>
          <span>{title}</span>
        </div>
      )}
      <div className={styles.body}>{children}</div>
    </aside>
  );
}
