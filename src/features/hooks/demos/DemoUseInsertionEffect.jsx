import { useId, useInsertionEffect, useState } from 'react';
import c from '../../../components/ui/Controles.module.css';
import styles from './Demos.module.css';

const COLORES = ['#7c3aed', '#0891b2', '#db2777', '#d97706', '#059669'];

export function DemoUseInsertionEffect() {
  const [color, setColor] = useState(COLORES[0]);
  const clase = `insercion-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const regla = `.${clase} { background: ${color}; box-shadow: 0 10px 24px ${color}55; }`;

  // Como una librería CSS-in-JS: mete un <style> en el <head> antes del layout
  useInsertionEffect(() => {
    const estilo = document.createElement('style');
    estilo.textContent = regla;
    document.head.appendChild(estilo);
    return () => estilo.remove();
  }, [regla]);

  return (
    <div className={c.stack}>
      <div className={c.row}>
        {COLORES.map((valor) => (
          <button
            key={valor}
            type="button"
            aria-label={`Color ${valor}`}
            className={`${styles.muestra} ${valor === color ? styles.muestraActiva : ''}`}
            onClick={() => setColor(valor)}
          >
            <svg viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="5" r="5" fill={valor} /></svg>
          </button>
        ))}
      </div>
      <div className={`${styles.cajaInsertada} ${clase}`}>Mi estilo vive en un &lt;style&gt; del &lt;head&gt;</div>
      <p className={c.salida}>{regla}</p>
    </div>
  );
}
