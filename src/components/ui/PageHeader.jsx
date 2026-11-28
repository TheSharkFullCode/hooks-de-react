import { Ilustracion } from './Ilustracion';
import styles from './PageHeader.module.css';

// Cabecera de cada página: migas, título con degradado, entradilla e ilustración.
export function PageHeader({ migas, titulo, entradilla, ilustracion, children }) {
  return (
    <header className={styles.header}>
      <div className={styles.texto}>
        <span className={styles.migas}>{migas}</span>
        <h1 className={styles.titulo}>{titulo}</h1>
        <p className={styles.entradilla}>{entradilla}</p>
        {children}
      </div>
      {ilustracion && <Ilustracion id={ilustracion} className={styles.ilustracion} />}
    </header>
  );
}
