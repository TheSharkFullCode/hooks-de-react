import { use } from 'react';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { SECCIONES } from '../config/secciones';
import { PreferenciasContext } from '../app/PreferenciasContext';
import { Logo } from './Logo';
import styles from './Navbar.module.css';

export function Navbar({ seccion, menuAbierto, onNavegar, onBuscar, onMenu }) {
  const { theme, toggleTheme } = use(PreferenciasContext);
  const oscuro = theme === 'dark';

  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <button
          type="button"
          className={styles.iconBtn}
          data-solo-movil
          onClick={onMenu}
          aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuAbierto}
        >
          {menuAbierto ? <X size={18} /> : <Menu size={18} />}
        </button>
        <Logo onClick={() => onNavegar('/aprende')} />
        <span className={styles.version}>React 19</span>

        <button type="button" className={styles.searchBtn} onClick={onBuscar}>
          <Search size={16} aria-hidden="true" />
          <span className={styles.searchText}>Buscar un hook…</span>
          <kbd className={styles.kbd}>Ctrl K</kbd>
        </button>

        <nav className={styles.nav} aria-label="Navegación principal">
          {SECCIONES.map((s) => (
            <button
              key={s.id}
              type="button"
              data-color={s.color}
              className={styles.navLink}
              aria-current={seccion === s.id ? 'page' : undefined}
              onClick={() => onNavegar(s.ruta)}
            >
              {s.etiqueta}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className={styles.iconBtn}
          onClick={toggleTheme}
          aria-label={oscuro ? 'Activar modo claro' : 'Activar modo oscuro'}
        >
          {oscuro ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
      <div className={styles.arcoiris} aria-hidden="true" />
    </header>
  );
}
