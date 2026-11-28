import { useState } from 'react';
import { useDebounce } from '../../../hooks/useDebounce';
import { HOOKS_DATA } from '../../../data/hooksData';
import c from '../../../components/ui/Controles.module.css';

export function DemoCustomHooks() {
  const [texto, setTexto] = useState('');
  const textoQuieto = useDebounce(texto, 500);
  const encontrados = HOOKS_DATA.filter((h) => h.name.toLowerCase().includes(textoQuieto.toLowerCase()));

  return (
    <div className={c.stack}>
      <input
        className={c.input}
        placeholder="Busca un hook (ej. effect)…"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <p className={c.nota}>
        Al teclear: «{texto}» · useDebounce (500 ms): «{textoQuieto}»
      </p>
      <p className={c.salida}>
        {encontrados.length} resultado(s): {encontrados.map((h) => h.name).join(', ') || '—'}
      </p>
    </div>
  );
}
