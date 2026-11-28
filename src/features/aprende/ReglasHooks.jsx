import styles from './ReglasHooks.module.css';

const REGLAS = [
  {
    titulo: 'Solo en el nivel superior',
    texto: 'Nunca dentro de bucles, if ni funciones anidadas. La única excepción es use() de React 19.',
    color: 'warning',
  },
  {
    titulo: 'Solo desde funciones de React',
    texto: 'Desde componentes de función o desde tus propios Custom Hooks (useMiHook).',
    color: 'tip',
  },
];

export function ReglasHooks() {
  return (
    <div className={styles.reglas}>
      {REGLAS.map((regla, i) => (
        <div key={regla.titulo} className={styles.regla} data-color={regla.color}>
          <span className={styles.numero}>{i + 1}</span>
          <div>
            <h3 className={styles.titulo}>{regla.titulo}</h3>
            <p className={styles.texto}>{regla.texto}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
