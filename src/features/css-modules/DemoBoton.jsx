import { useState } from 'react';
import { Boton } from './Boton';
import estilosBoton from './Boton.module.css';
import { TAMANOS, VARIANTES } from './codigoBoton';
import c from '../../components/ui/Controles.module.css';
import styles from './CssModulesPage.module.css';

function Selector({ titulo, opciones, valor, onCambio }) {
  return (
    <div className={c.stack}>
      <span className={c.label}>{titulo}</span>
      <div className={c.pillGroup}>
        {opciones.map((op) => (
          <button key={op} type="button" className={`${c.pill} ${valor === op ? c.pillActive : ''}`} onClick={() => onCambio(op)}>
            {op}
          </button>
        ))}
      </div>
    </div>
  );
}

export function DemoBoton() {
  const [variant, setVariant] = useState('primary');
  const [size, setSize] = useState('md');

  return (
    <div className={c.stack}>
      <div className={styles.selectores}>
        <Selector titulo="variant" opciones={VARIANTES} valor={variant} onCambio={setVariant} />
        <Selector titulo="size" opciones={TAMANOS} valor={size} onCambio={setSize} />
      </div>
      <div className={styles.escenario}>
        <Boton variant={variant} size={size}>Soy el Boton real</Boton>
      </div>
      <p className={c.salida}>
        styles.{variant} → «{estilosBoton[variant]}» · styles.{size} → «{estilosBoton[size]}»
      </p>
      <p className={c.nota}>Ese nombre raro lo genera Vite: por eso dos componentes pueden tener .primary sin pisarse.</p>
    </div>
  );
}
