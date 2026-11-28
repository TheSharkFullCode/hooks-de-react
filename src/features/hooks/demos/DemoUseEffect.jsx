import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import c from '../../../components/ui/Controles.module.css';

export function DemoUseEffect() {
  const [segundos, setSegundos] = useState(0);
  const [activo, setActivo] = useState(false);

  // Se sincroniza con un sistema externo (setInterval) y lo limpia al pausar
  useEffect(() => {
    if (!activo) return;
    const id = setInterval(() => setSegundos((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [activo]);

  return (
    <div className={c.row}>
      <span className={c.valorGrande}>{segundos}s</span>
      <button type="button" className={c.btn} onClick={() => setActivo((v) => !v)}>
        {activo ? <Pause size={16} /> : <Play size={16} />}
        {activo ? 'Pausar' : 'Iniciar'}
      </button>
      <button
        type="button"
        className={c.btnSecondary}
        onClick={() => {
          setActivo(false);
          setSegundos(0);
        }}
      >
        <RotateCcw size={14} /> Reiniciar
      </button>
    </div>
  );
}
