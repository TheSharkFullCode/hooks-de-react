import styles from './Boton.module.css';

// El mismo Boton que se explica en la página, usado de verdad en la demo
export function Boton({ variant = 'primary', size = 'md', children, ...props }) {
  return (
    <button type="button" className={`${styles.base} ${styles[variant]} ${styles[size]}`} {...props}>
      {children}
    </button>
  );
}
