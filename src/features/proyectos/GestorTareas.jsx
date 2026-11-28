import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import c from '../../components/ui/Controles.module.css';
import styles from './Proyectos.module.css';

const INICIALES = [
  { id: 1, text: 'Aprender useState y useEffect', done: true },
  { id: 2, text: 'Probar CSS Modules en Vite', done: false },
];

export function GestorTareas() {
  const [tareas, setTareas] = useLocalStorage('react-guide-tasks', INICIALES);
  const [nueva, setNueva] = useState('');
  const hechas = tareas.filter((t) => t.done).length;

  const anadir = (e) => {
    e.preventDefault();
    const texto = nueva.trim();
    if (!texto) return;
    setTareas((prev) => [...prev, { id: crypto.randomUUID(), text: texto, done: false }]);
    setNueva('');
  };

  const alternar = (id) => setTareas((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const borrar = (id) => setTareas((prev) => prev.filter((t) => t.id !== id));

  return (
    <div className={c.stack}>
      <form onSubmit={anadir} className={c.row}>
        <input className={`${c.input} ${c.crece}`} placeholder="Nueva tarea de React…" value={nueva} onChange={(e) => setNueva(e.target.value)} />
        <button type="submit" className={c.btn}><Plus size={16} /> Añadir</button>
      </form>
      <div className={styles.progreso} style={{ '--hecho': `${tareas.length ? (hechas / tareas.length) * 100 : 0}%` }}>
        <span>{hechas} de {tareas.length} hechas</span>
      </div>
      <ul className={c.lista}>
        {tareas.map((t) => (
          <li key={t.id} className={c.item}>
            <label className={`${c.row} ${styles.tarea} ${t.done ? styles.hecha : ''}`}>
              <input type="checkbox" checked={t.done} onChange={() => alternar(t.id)} />
              <span>{t.text}</span>
            </label>
            <button type="button" className={styles.borrar} onClick={() => borrar(t.id)} aria-label={`Borrar «${t.text}»`}>
              <Trash2 size={16} />
            </button>
          </li>
        ))}
      </ul>
      {tareas.length === 0 && <p className={c.nota}>Sin tareas. ¡Añade la primera!</p>}
    </div>
  );
}
