import { useState } from 'react';
import c from '../../components/ui/Controles.module.css';
import styles from './JsEsencial.module.css';

export function DemoStrings() {
  const [texto, setTexto] = useState('   React 19 + Hooks   ');
  const limpio = texto.trim();

  const resultados = [
    { metodo: '.trim()', valor: `"${limpio}"` },
    { metodo: '.toLowerCase()', valor: `"${limpio.toLowerCase()}"` },
    { metodo: ".includes('hooks')", valor: String(limpio.toLowerCase().includes('hooks')) },
    { metodo: '.split(/\\s+/)', valor: JSON.stringify(limpio ? limpio.split(/\s+/) : []) },
  ];

  return (
    <div className={c.stack}>
      <input className={c.input} value={texto} onChange={(e) => setTexto(e.target.value)} />
      <dl className={styles.resultados}>
        {resultados.map((r) => (
          <div key={r.metodo} className={styles.fila}>
            <dt>
              <code>{r.metodo}</code>
            </dt>
            <dd>{r.valor}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
