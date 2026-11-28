import { GRUPOS } from '../config/secciones';
import { useKeyboardShortcut } from '../hooks/useKeyboardShortcut';
import { SidebarHooks } from './SidebarHooks';
import styles from './Sidebar.module.css';

export function Sidebar({ seccion, parametro, abierto, onNavegar, onCerrar }) {
  useKeyboardShortcut('Escape', onCerrar, { enabled: abierto });

  return (
    <>
      {abierto && <div className={styles.overlay} onClick={onCerrar} aria-hidden="true" />}
      <aside className={`${styles.sidebar} ${abierto ? styles.open : ''}`} aria-label="Menú lateral">
        {GRUPOS.map((grupo) => (
          <div key={grupo.titulo} className={styles.group}>
            <div className={styles.groupTitle}>{grupo.titulo}</div>
            <ul className={styles.list}>
              {grupo.secciones.map((s) => (
                <li key={s.id} data-color={s.color}>
                  <button
                    type="button"
                    className={styles.itemBtn}
                    aria-current={seccion === s.id && !parametro ? 'page' : undefined}
                    onClick={() => onNavegar(s.ruta)}
                  >
                    <span className={styles.punto} aria-hidden="true" />
                    {s.titulo}
                  </button>
                  {s.id === 'hooks' && seccion === 'hooks' && (
                    <SidebarHooks parametro={parametro} onNavegar={onNavegar} />
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </aside>
    </>
  );
}
