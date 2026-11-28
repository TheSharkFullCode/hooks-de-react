import { useCallback, useRef, useState } from 'react';
import c from '../../../components/ui/Controles.module.css';

const VEREDICTOS = {
  guardada: 'Referencia guardada. Ahora pulsa «Re-renderizar» y vuelve a comparar.',
  misma: '✅ Es la MISMA función: un hijo con memo() no se volvería a pintar.',
  nueva: '❌ Es una función NUEVA: cada render crea otra y el hijo se repinta.',
};

export function DemoUseCallback() {
  const [renders, setRenders] = useState(0);
  const [usarCallback, setUsarCallback] = useState(true);
  const [veredicto, setVeredicto] = useState(null);
  const anteriorRef = useRef(null);

  const memorizada = useCallback(() => 'guardar', []);
  const normal = () => 'guardar';
  const funcion = usarCallback ? memorizada : normal;

  const comparar = () => {
    if (anteriorRef.current === null) setVeredicto('guardada');
    else setVeredicto(anteriorRef.current === funcion ? 'misma' : 'nueva');
    anteriorRef.current = funcion;
  };

  const cambiarModo = (valor) => {
    setUsarCallback(valor);
    setVeredicto(null);
    anteriorRef.current = null;
  };

  return (
    <div className={c.stack}>
      <label className={c.row}>
        <input type="checkbox" checked={usarCallback} onChange={(e) => cambiarModo(e.target.checked)} />
        <span className={c.label}>Usar useCallback</span>
      </label>
      <div className={c.row}>
        <button type="button" className={c.btnSecondary} onClick={() => setRenders((r) => r + 1)}>
          Re-renderizar ({renders})
        </button>
        <button type="button" className={c.btn} onClick={comparar}>¿Es la misma función?</button>
      </div>
      <p className={c.salida}>{veredicto ? VEREDICTOS[veredicto] : 'Pulsa «¿Es la misma función?» para empezar.'}</p>
    </div>
  );
}
