import { useState } from 'react';
import { Heart, RotateCcw } from 'lucide-react';
import controles from '../../components/ui/Controles.module.css';
import styles from './DemoMeGusta.module.css';

export function DemoMeGusta() {
  const [likes, setLikes] = useState(0);

  return (
    <div className={controles.row}>
      <button
        type="button"
        key={likes}
        className={`${controles.btn} ${likes > 0 ? styles.latido : ''}`}
        onClick={() => setLikes((l) => l + 1)}
      >
        <Heart size={16} fill="currentColor" /> Me gusta ({likes})
      </button>
      <button type="button" className={controles.btnSecondary} onClick={() => setLikes(0)}>
        <RotateCcw size={14} /> Reiniciar
      </button>
    </div>
  );
}
