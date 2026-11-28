import { useState, useRef, useEffect } from 'react';
import { CornerDownLeft, Search } from 'lucide-react';
import { useDebounce } from '../hooks/useDebounce';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { filtrarIndice } from '../utils/filtrarIndice';
import styles from './SearchModal.module.css';

// Se monta solo cuando está abierto: al cerrarlo, su estado desaparece
// solo (no hace falta un useEffect que vacíe la búsqueda).
export function SearchModal({ onCerrar, onNavegar }) {
  const [query, setQuery] = useState('');
  const [activo, setActivo] = useState(0);
  const consulta = useDebounce(query, 120);
  const modalRef = useRef(null);
  useFocusTrap(modalRef);

  const resultados = filtrarIndice(consulta);
  const indice = Math.min(activo, resultados.length - 1);

  useEffect(() => {
    modalRef.current?.querySelector('[data-activo="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [indice]);

  const elegir = (item) => {
    onCerrar();
    onNavegar(item.ruta);
  };

  const handleKeyDown = (e) => {
    const mover = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (e.key === 'Escape') onCerrar();
    else if (mover) {
      e.preventDefault();
      setActivo(Math.max(0, Math.min(indice + mover, resultados.length - 1)));
    } else if (e.key === 'Enter' && resultados[indice]) elegir(resultados[indice]);
  };

  return (
    <div className={styles.backdrop} onClick={onCerrar}>
      <div
        ref={modalRef}
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-label="Buscador"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className={styles.inputWrap}>
          <Search size={18} aria-hidden="true" />
          <input
            autoFocus
            type="text"
            className={styles.input}
            placeholder="Busca un hook, un tema o un proyecto…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActivo(0);
            }}
          />
          <button type="button" className={styles.closeBtn} onClick={onCerrar}>
            ESC
          </button>
        </div>
        <ul className={styles.results}>
          {resultados.length === 0 && <li className={styles.empty}>Nada para «{query}»</li>}
          {resultados.map((item, i) => (
            <li key={item.id} data-color={item.color}>
              <button
                type="button"
                className={styles.resultItem}
                data-activo={i === indice}
                onMouseEnter={() => setActivo(i)}
                onClick={() => elegir(item)}
              >
                <span className={styles.punto} aria-hidden="true" />
                <span className={styles.resultTitle}>{item.titulo}</span>
                <span className={styles.resultMeta}>{item.etiqueta}</span>
                {i === indice && <CornerDownLeft size={14} aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
