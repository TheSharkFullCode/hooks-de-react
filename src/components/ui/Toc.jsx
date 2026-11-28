import styles from './Toc.module.css';

// Índice "En esta página". Usa botones (no #anclas) porque el # de la URL
// ya lo usa la navegación entre secciones.
export function Toc({ items }) {
  const irA = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <nav className={styles.toc} aria-label="En esta página">
      <span className={styles.titulo}>En esta página</span>
      {items.map((item, i) => (
        <button key={item.id} type="button" className={styles.enlace} onClick={() => irA(item.id)}>
          <span className={styles.numero}>{i + 1}</span>
          {item.label}
        </button>
      ))}
    </nav>
  );
}
