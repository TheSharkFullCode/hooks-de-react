import { use } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { PreferenciasContext } from '../../app/PreferenciasContext';
import c from '../../components/ui/Controles.module.css';
import styles from './Proyectos.module.css';

const PALETA = ['#4f46e5', '#7c3aed', '#0891b2', '#059669', '#db2777', '#dc2626', '#d97706'];

export function EditorTema() {
  const { brand, setBrand, theme } = use(PreferenciasContext);
  const actual = brand ?? PALETA[0];

  return (
    <div className={c.stack} data-color="marca">
      <div className={c.row}>
        {PALETA.map((color) => (
          <button key={color} type="button" className={styles.swatch} onClick={() => setBrand(color)} aria-label={`Usar ${color}`} aria-pressed={actual === color}>
            <svg viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="5" r="5" fill={color} /></svg>
            {actual === color && <Check size={14} className={styles.check} />}
          </button>
        ))}
        <input type="color" value={actual} onChange={(e) => setBrand(e.target.value)} aria-label="Elegir cualquier color" />
        <button type="button" className={c.btnSecondary} onClick={() => setBrand(null)}>
          <RotateCcw size={14} /> Original
        </button>
      </div>
      <div className={c.row}>
        <button type="button" className={c.btn}>Botón de marca</button>
        <span className={c.salida}>--brand-user: {brand ?? 'sin cambiar'}</span>
      </div>
      <p className={c.nota}>
        Mira la etiqueta «React 19» de arriba y el buscador: cambian contigo. En modo {theme === 'dark' ? 'oscuro' : 'claro'},
        tokens.css {theme === 'dark' ? 'aclara el color con color-mix() para que se lea bien' : 'lo usa tal cual'}.
      </p>
    </div>
  );
}
