import { useMemo, useState } from 'react';
import { contarPrimos } from '../../../utils/calculos';
import c from '../../../components/ui/Controles.module.css';

export function DemoUseMemo() {
  const [limite, setLimite] = useState(80000);
  const [texto, setTexto] = useState('');
  const [usarMemo, setUsarMemo] = useState(true);

  // Solo recalcula cuando cambia "limite". Escribir en el input NO lo dispara.
  const enCache = useMemo(() => contarPrimos(limite), [limite]);
  const primos = usarMemo ? enCache : contarPrimos(limite);

  return (
    <div className={c.stack}>
      <label className={c.row}>
        <input type="checkbox" checked={usarMemo} onChange={(e) => setUsarMemo(e.target.checked)} />
        <span className={c.label}>Usar useMemo</span>
      </label>
      <label className={c.stack}>
        <span className={c.label}>Contar primos hasta {limite.toLocaleString('es-ES')}</span>
        <input type="range" min="10000" max="150000" step="10000" value={limite} onChange={(e) => setLimite(Number(e.target.value))} />
      </label>
      <input
        className={c.input}
        placeholder="Escribe rápido aquí (estado que no tiene nada que ver)…"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <p className={c.salida}>Hay {primos.toLocaleString('es-ES')} números primos.</p>
      <p className={c.nota}>Quita useMemo y escribe en el input: cada tecla vuelve a contar los primos y se nota el tirón.</p>
    </div>
  );
}
