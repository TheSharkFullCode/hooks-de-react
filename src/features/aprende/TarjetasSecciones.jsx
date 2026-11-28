import { ArrowRight } from 'lucide-react';
import { SECCIONES } from '../../config/secciones';
import { Ilustracion } from '../../components/ui/Ilustracion';
import styles from './TarjetasSecciones.module.css';

// Tarjetas tipo post-it: giradas en reposo; al pasar el ratón se
// enderezan y se levantan con una sombra más grande.
export function TarjetasSecciones({ onNavegar }) {
  const resto = SECCIONES.filter((s) => s.id !== 'aprende');

  return (
    <div className={styles.grid}>
      {resto.map((s) => (
        <button key={s.id} type="button" data-color={s.color} className={styles.postit} onClick={() => onNavegar(s.ruta)}>
          <Ilustracion id={s.ilustracion} className={styles.mini} />
          <span className={styles.titulo}>{s.etiqueta}</span>
          <span className={styles.texto}>{s.resumen}</span>
          <span className={styles.ir}>
            Entrar <ArrowRight size={14} />
          </span>
        </button>
      ))}
    </div>
  );
}
