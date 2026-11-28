import { useState } from 'react';
import { ORDENES, ROLES, USUARIOS } from '../../data/usuarios';
import c from '../../components/ui/Controles.module.css';
import styles from './JsEsencial.module.css';

const ORDENAR = {
  nombre: (a, b) => a.name.localeCompare(b.name),
  puntos: (a, b) => b.score - a.score,
};

export function DemoArrays() {
  const [rol, setRol] = useState('Todos');
  const [orden, setOrden] = useState('nombre');

  const lista = USUARIOS.filter((u) => rol === 'Todos' || u.role === rol).sort(ORDENAR[orden]);
  const media = Math.round(lista.reduce((acc, u) => acc + u.score, 0) / (lista.length || 1));

  return (
    <div className={c.stack}>
      <div className={c.pillGroup}>
        {ROLES.map((r) => (
          <button key={r} type="button" className={`${c.pill} ${rol === r ? c.pillActive : ''}`} onClick={() => setRol(r)}>
            {r}
          </button>
        ))}
        {ORDENES.map((o) => (
          <button key={o.id} type="button" className={`${c.pill} ${orden === o.id ? c.pillActive : ''}`} onClick={() => setOrden(o.id)}>
            {o.etiqueta}
          </button>
        ))}
      </div>
      <ul className={c.lista}>
        {lista.map((u) => (
          <li key={u.id} className={c.item}>
            <span>
              <strong>{u.name}</strong> · {u.role}
            </span>
            <span className={styles.barra} style={{ '--puntos': `${u.score}%` }}>
              <span className={styles.relleno} />
            </span>
          </li>
        ))}
      </ul>
      <p className={c.salida}>.reduce() → media de {lista.length} persona(s): {media} pts</p>
    </div>
  );
}
