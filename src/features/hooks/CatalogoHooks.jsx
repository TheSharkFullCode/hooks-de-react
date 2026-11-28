import { useState } from 'react';
import { Search } from 'lucide-react';
import { HOOKS_DATA, HOOK_CATEGORIES } from '../../data/hooksData';
import { colorDeCategoria } from '../../config/categorias';
import { PageHeader } from '../../components/ui/PageHeader';
import { HookCard } from './HookCard';
import c from '../../components/ui/Controles.module.css';
import pagina from '../../layouts/Pagina.module.css';
import styles from './CatalogoHooks.module.css';

export function CatalogoHooks({ onNavegar }) {
  const [categoria, setCategoria] = useState('Todos');
  const [busqueda, setBusqueda] = useState('');

  const texto = busqueda.toLowerCase();
  const filtrados = HOOKS_DATA.filter(
    (h) =>
      (categoria === 'Todos' || h.category === categoria) &&
      `${h.name} ${h.summary}`.toLowerCase().includes(texto)
  );

  return (
    <article className={pagina.page}>
      <PageHeader
        migas="Referencia › Hooks"
        titulo="Los 20 Hooks de React 19"
        entradilla="Pulsa cualquier tarjeta: cada hook tiene su firma, su teoría, código para copiar y una demo en vivo."
        ilustracion="hooks"
      />

      <div className={styles.buscador}>
        <Search size={18} aria-hidden="true" />
        <input
          type="search"
          className={styles.input}
          placeholder="Filtrar (ej. effect, formulario, rendimiento)…"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
        <span className={styles.contador}>{filtrados.length} / {HOOKS_DATA.length}</span>
      </div>

      <div className={c.pillGroup}>
        {HOOK_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            data-color={colorDeCategoria(cat)}
            className={`${c.pill} ${categoria === cat ? c.pillActive : ''}`}
            onClick={() => setCategoria(cat)}
          >
            <span className={c.punto} aria-hidden="true" />
            {cat}
          </button>
        ))}
      </div>

      {filtrados.length === 0 && <p className={styles.vacio}>Ningún hook coincide con «{busqueda}».</p>}
      <div className={pagina.grid}>
        {filtrados.map((hook) => (
          <HookCard key={hook.id} hook={hook} onAbrir={() => onNavegar(`/hooks/${hook.id}`)} />
        ))}
      </div>
    </article>
  );
}
