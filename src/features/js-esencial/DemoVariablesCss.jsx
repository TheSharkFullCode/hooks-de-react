import { useState } from 'react';
import { COLORES_TARJETA } from './contenido';
import c from '../../components/ui/Controles.module.css';
import styles from './JsEsencial.module.css';

export function DemoVariablesCss() {
  const [color, setColor] = useState(COLORES_TARJETA[0]);
  const [giro, setGiro] = useState(-3);

  return (
    <div className={c.stack}>
      <div className={c.row}>
        <label className={c.label} htmlFor="color-tarjeta">Color</label>
        <input id="color-tarjeta" type="color" value={color} onChange={(e) => setColor(e.target.value)} />
        <label className={c.label} htmlFor="giro-tarjeta">Giro: {giro}°</label>
        <input id="giro-tarjeta" type="range" min="-10" max="10" value={giro} onChange={(e) => setGiro(Number(e.target.value))} />
      </div>
      {/* Solo pasamos VARIABLES: el aspecto sigue estando en el .module.css */}
      <div className={styles.tarjeta} style={{ '--card-accent': color, '--card-giro': `${giro}deg` }}>
        <strong>Tarjeta con var(--card-accent)</strong>
        <code>{`style={{ '--card-accent': '${color}' }}`}</code>
      </div>
    </div>
  );
}
