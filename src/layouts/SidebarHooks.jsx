import { HOOKS_DATA } from '../data/hooksData';
import { colorDeCategoria } from '../config/categorias';
import styles from './Sidebar.module.css';

// Sub-lista con los 20 hooks: cada uno lleva a su URL propia (#/hooks/useEffect)
export function SidebarHooks({ parametro, onNavegar }) {
  return (
    <ul className={styles.subList}>
      {HOOKS_DATA.map((hook) => (
        <li key={hook.id} data-color={colorDeCategoria(hook.category)}>
          <button
            type="button"
            className={styles.subItem}
            aria-current={parametro === hook.id ? 'page' : undefined}
            onClick={() => onNavegar(`/hooks/${hook.id}`)}
          >
            {hook.name}
          </button>
        </li>
      ))}
    </ul>
  );
}
