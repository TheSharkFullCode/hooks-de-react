import styles from './Badge.module.css';

// Etiqueta pequeña. Sin "color" usa el --accent de donde esté.
export function Badge({ children, color }) {
  return (
    <span className={styles.badge} data-color={color}>
      {children}
    </span>
  );
}
