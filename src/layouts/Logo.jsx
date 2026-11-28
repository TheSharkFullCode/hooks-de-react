import styles from './Logo.module.css';

export function Logo({ onClick }) {
  return (
    <button type="button" className={styles.logo} onClick={onClick} aria-label="Ir al inicio">
      <svg className={styles.marca} viewBox="0 0 48 48" aria-hidden="true">
        <defs>
          <linearGradient id="logo-degradado" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--c-aprende)" />
            <stop offset="0.5" stopColor="var(--c-hooks)" />
            <stop offset="1" stopColor="var(--c-proyectos)" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="12" fill="url(#logo-degradado)" />
        <path d="M28 11v16a7 7 0 0 1-14 0v-3" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" />
        <circle cx="28" cy="11" r="3.2" fill="#fff" />
        <circle cx="14" cy="22" r="2.6" fill="#fde68a" />
      </svg>
      <span className={styles.nombre}>
        use<span className={styles.resalte}>Custom</span>-Hooks
      </span>
    </button>
  );
}
