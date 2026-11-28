import { useDeferredValue, useState } from 'react';
import c from '../../../components/ui/Controles.module.css';
import { ListaLenta } from './ListaLenta';
import styles from './Demos.module.css';

export function DemoUseDeferredValue() {
  const [texto, setTexto] = useState('');
  const textoDiferido = useDeferredValue(texto);
  const desactualizada = texto !== textoDiferido;

  return (
    <div className={c.stack}>
      <input
        className={c.input}
        placeholder="Escribe rápido: el input nunca se traba"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <p className={c.nota}>
        Input: «{texto}» · Lista: «{textoDiferido}» {desactualizada && '· actualizando…'}
      </p>
      <div className={`${styles.panel} ${desactualizada ? styles.pendiente : ''}`}>
        <ListaLenta filtro={textoDiferido} cantidad={150} />
      </div>
    </div>
  );
}
