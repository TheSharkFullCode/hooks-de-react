import { useState } from 'react';
import c from '../../../components/ui/Controles.module.css';

export function DemoUseState() {
  const [count, setCount] = useState(0);
  const [nombre, setNombre] = useState('');

  return (
    <div className={c.stack}>
      <div className={c.row}>
        <span className={c.valorGrande}>{count}</span>
        <button type="button" className={c.btn} onClick={() => setCount((n) => n + 1)}>+1</button>
        <button type="button" className={c.btnSecondary} onClick={() => setCount((n) => n - 1)}>-1</button>
        <button type="button" className={c.btnSecondary} onClick={() => setCount(0)}>Reiniciar</button>
      </div>
      <input
        className={c.input}
        placeholder="Escribe tu nombre…"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <p className={c.salida}>¡Hola, {nombre.trim() || 'desconocido'}! Cada tecla es un setNombre.</p>
    </div>
  );
}
