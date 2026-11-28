import { ArrowRight, Sparkles } from 'lucide-react';
import { Ilustracion } from '../../components/ui/Ilustracion';
import { HOOKS_DATA } from '../../data/hooksData';
import controles from '../../components/ui/Controles.module.css';
import styles from './HeroPortada.module.css';

const DATOS = [
  { valor: HOOKS_DATA.length, texto: 'hooks explicados', color: 'hooks' },
  { valor: HOOKS_DATA.length, texto: 'demos en vivo', color: 'react19' },
  { valor: 3, texto: 'mini proyectos', color: 'proyectos' },
];

export function HeroPortada({ onNavegar }) {
  return (
    <header className={styles.hero}>
      <div className={styles.manchas} aria-hidden="true" />
      <div className={styles.texto}>
        <span className={styles.chip}>
          <Sparkles size={14} aria-hidden="true" /> Guía interactiva · React 19
        </span>
        <h1 className={styles.titulo}>
          <span className={styles.sinCorte}>Aprende React 19</span> <span className={styles.degradado}>enganchando hooks</span>
        </h1>
        <p className={styles.entradilla}>
          Teoría corta, código que puedes copiar y una demo en vivo para cada hook. Sin humo: tocas,
          rompes y entiendes.
        </p>
        <div className={controles.row}>
          <button type="button" className={controles.btn} onClick={() => onNavegar('/hooks')}>
            Ver los 20 hooks <ArrowRight size={16} />
          </button>
          <button type="button" className={controles.btnSecondary} onClick={() => onNavegar('/proyectos')}>
            Ir a los proyectos
          </button>
        </div>
        <ul className={styles.datos}>
          {DATOS.map((d) => (
            <li key={d.texto} data-color={d.color}>
              <strong>{d.valor}</strong> {d.texto}
            </li>
          ))}
        </ul>
      </div>
      <Ilustracion id="aprende" className={styles.ilustracion} />
    </header>
  );
}
