import { useState, useTransition } from 'react';
import c from '../../../components/ui/Controles.module.css';
import { ListaLenta } from './ListaLenta';
import styles from './Demos.module.css';

const PESTANAS = [
  { id: 'inicio', etiqueta: 'Inicio' },
  { id: 'lenta', etiqueta: 'Lista lenta (200)' },
  { id: 'contacto', etiqueta: 'Contacto' },
];

export function DemoUseTransition() {
  const [pestana, setPestana] = useState('inicio');
  const [usarTransicion, setUsarTransicion] = useState(true);
  const [isPending, startTransition] = useTransition();

  const elegir = (id) => (usarTransicion ? startTransition(() => setPestana(id)) : setPestana(id));

  return (
    <div className={c.stack}>
      <label className={c.row}>
        <input type="checkbox" checked={usarTransicion} onChange={(e) => setUsarTransicion(e.target.checked)} />
        <span className={c.label}>Usar startTransition</span>
      </label>
      <div className={c.pillGroup}>
        {PESTANAS.map((p) => (
          <button key={p.id} type="button" className={`${c.pill} ${pestana === p.id ? c.pillActive : ''}`} onClick={() => elegir(p.id)}>
            {p.etiqueta}
          </button>
        ))}
        {isPending && <span className={c.label}>Cargando…</span>}
      </div>
      <div className={`${styles.panel} ${isPending ? styles.pendiente : ''}`}>
        {pestana === 'inicio' && <p>Pulsa «Lista lenta» y, antes de que cargue, pulsa «Contacto».</p>}
        {pestana === 'lenta' && <ListaLenta />}
        {pestana === 'contacto' && <p>Con la transición puedes cambiar de idea sin esperar. Sin ella, la pantalla se congela.</p>}
      </div>
    </div>
  );
}
