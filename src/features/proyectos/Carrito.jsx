import { useEffect, useReducer } from 'react';
import { Minus, Plus, ShoppingCart } from 'lucide-react';
import { PRODUCTOS, formatearEuros } from '../../data/productos';
import { carritoReducer, leerCarrito } from './carritoReducer';
import c from '../../components/ui/Controles.module.css';
import styles from './Proyectos.module.css';

export function Carrito() {
  const [carrito, dispatch] = useReducer(carritoReducer, null, leerCarrito);

  useEffect(() => {
    localStorage.setItem('react-guide-cart', JSON.stringify(carrito));
  }, [carrito]);

  const lineas = PRODUCTOS.filter((p) => carrito[p.id]).map((p) => ({ ...p, cantidad: carrito[p.id] }));
  const unidades = lineas.reduce((acc, l) => acc + l.cantidad, 0);
  const total = lineas.reduce((acc, l) => acc + l.cantidad * l.precio, 0);

  return (
    <div className={styles.tienda}>
      <ul className={styles.productos}>
        {PRODUCTOS.map((p) => (
          <li key={p.id} data-color={p.color} className={styles.producto}>
            <span className={styles.emoji} aria-hidden="true">{p.emoji}</span>
            <strong>{p.nombre}</strong>
            <span className={styles.precio}>{formatearEuros(p.precio)}</span>
            <div className={c.row}>
              <button type="button" className={styles.cantidadBtn} onClick={() => dispatch({ type: 'quitar', id: p.id })} disabled={!carrito[p.id]} aria-label={`Quitar ${p.nombre}`}><Minus size={14} /></button>
              <span className={styles.cantidad}>{carrito[p.id] ?? 0}</span>
              <button type="button" className={styles.cantidadBtn} onClick={() => dispatch({ type: 'anadir', id: p.id })} aria-label={`Añadir ${p.nombre}`}><Plus size={14} /></button>
            </div>
          </li>
        ))}
      </ul>
      <aside className={styles.resumen}>
        <span className={c.row}><ShoppingCart size={18} /> <strong>Tu carrito</strong></span>
        {lineas.length === 0 && <p className={c.nota}>Vacío. Añade algo con +.</p>}
        {lineas.map((l) => (
          <p key={l.id} className={styles.linea}>
            <span>{l.cantidad} × {l.nombre}</span>
            <span>{formatearEuros(l.cantidad * l.precio)}</span>
          </p>
        ))}
        <p className={styles.total}>
          <span>{unidades} artículo(s)</span>
          <strong>{formatearEuros(total)}</strong>
        </p>
        <button type="button" className={c.btnSecondary} onClick={() => dispatch({ type: 'vaciar' })} disabled={!lineas.length}>
          Vaciar carrito
        </button>
      </aside>
    </div>
  );
}
