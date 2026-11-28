import { useLayoutEffect, useRef, useState } from 'react';
import c from '../../../components/ui/Controles.module.css';
import styles from './Demos.module.css';

export function DemoUseLayoutEffect() {
  const [texto, setTexto] = useState('Escríbeme algo más largo');
  const cajaRef = useRef(null);
  const medidaRef = useRef(null);

  // Mide la caja ANTES de que el navegador pinte: la etiqueta nunca parpadea
  useLayoutEffect(() => {
    const { width, height } = cajaRef.current.getBoundingClientRect();
    medidaRef.current.textContent = `${Math.round(width)} × ${Math.round(height)} px`;
  }, [texto]);

  return (
    <div className={c.stack}>
      <input className={c.input} value={texto} onChange={(e) => setTexto(e.target.value)} />
      <div className={styles.medible}>
        <span ref={cajaRef} className={styles.caja}>
          {texto || '·'}
        </span>
        <span ref={medidaRef} className={styles.etiquetaMedida} />
      </div>
    </div>
  );
}
