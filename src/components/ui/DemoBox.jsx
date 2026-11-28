import styles from './DemoBox.module.css';

export function DemoBox({ title = 'Demo interactiva', children }) {
  return (
    <div className={styles.box}>
      <div className={styles.header}>
        <span className={styles.title}>{title}</span>
        <span className={styles.vivo}>
          <span className={styles.dot} aria-hidden="true" />
          En vivo
        </span>
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
