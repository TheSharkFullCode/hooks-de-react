import { SECCIONES } from '../config/secciones';
import { Logo } from './Logo';
import styles from './Footer.module.css';

export function Footer({ onNavegar }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.arcoiris} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.marca}>
          <Logo onClick={() => onNavegar('/aprende')} />
          <p>Guía interactiva para aprender React 19 en español: teoría corta y una demo en vivo para cada hook.</p>
        </div>
        <nav className={styles.columna} aria-label="Secciones">
          <span className={styles.titulo}>Secciones</span>
          {SECCIONES.map((s) => (
            <button key={s.id} type="button" data-color={s.color} className={styles.enlace} onClick={() => onNavegar(s.ruta)}>
              <span className={styles.punto} aria-hidden="true" />
              {s.etiqueta}
            </button>
          ))}
        </nav>
        <div className={styles.columna}>
          <span className={styles.titulo}>Proyecto</span>
          <a className={styles.enlace} href="https://github.com/TheSharkFullCode" target="_blank" rel="noreferrer">
            GitHub · TheSharkFullCode
          </a>
          <span className={styles.enlace}>React 19 · Vite · CSS Modules</span>
        </div>
      </div>
      <p className={styles.firma}>© 2026 Oscar Rodríguez</p>
    </footer>
  );
}
