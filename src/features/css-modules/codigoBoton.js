// Código que se enseña en la página de CSS Modules (es el mismo que usa Boton.jsx)
export const CODIGO_CSS = `.base {
  border-radius: var(--radius-md);
  font-weight: 600;
  border: 2px solid transparent;
}

.primary { background-color: var(--accent); color: white; }
.outline { background: transparent; border-color: var(--accent); }
.ghost   { background-color: var(--accent-soft); }

.sm { padding: 0.35rem 0.75rem; }
.md { padding: 0.6rem 1.1rem; }
.lg { padding: 0.85rem 1.5rem; }`;

export const CODIGO_JSX = `import styles from './Boton.module.css';

export function Boton({ variant = 'primary', size = 'md', children }) {
  return (
    <button className={\`\${styles.base} \${styles[variant]} \${styles[size]}\`}>
      {children}
    </button>
  );
}`;

export const VARIANTES = ['primary', 'outline', 'ghost'];
export const TAMANOS = ['sm', 'md', 'lg'];
