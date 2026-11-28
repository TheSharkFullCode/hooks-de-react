import { useDebugValue, useState } from 'react';
import c from '../../../components/ui/Controles.module.css';

// Custom Hook con etiqueta para React DevTools
function useVidas(inicial = 3) {
  const [vidas, setVidas] = useState(inicial);
  useDebugValue(vidas > 0 ? `${vidas} vidas` : 'GAME OVER');
  return { vidas, perder: () => setVidas((v) => Math.max(0, v - 1)), reiniciar: () => setVidas(inicial) };
}

export function DemoUseDebugValue() {
  const { vidas, perder, reiniciar } = useVidas();

  return (
    <div className={c.stack}>
      <div className={c.row}>
        <span className={c.valorGrande}>{vidas > 0 ? '❤️'.repeat(vidas) : 'GAME OVER'}</span>
        <button type="button" className={c.btn} onClick={perder}>Perder vida</button>
        <button type="button" className={c.btnSecondary} onClick={reiniciar}>Reiniciar</button>
      </div>
      <p className={c.nota}>
        Abre React DevTools → Components → DemoUseDebugValue: junto a <code>Vidas</code> verás
        «{vidas > 0 ? `${vidas} vidas` : 'GAME OVER'}».
      </p>
    </div>
  );
}
