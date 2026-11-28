import { memo } from 'react';
import { trabajoPesado } from '../../../utils/calculos';
import styles from './Demos.module.css';

// Cada elemento hace trabajo pesado a propósito para que se note el bloqueo
function ElementoLento({ texto, indice }) {
  trabajoPesado(indice);
  return <li className={styles.elementoLento}>{texto}</li>;
}

export const ListaLenta = memo(function ListaLenta({ filtro = '', cantidad = 200 }) {
  const elementos = Array.from({ length: cantidad }, (_, i) => `Elemento ${i + 1} ${filtro}`.trim());
  return (
    <ul className={styles.listaLenta}>
      {elementos.map((texto, i) => (
        <ElementoLento key={i} texto={texto} indice={i} />
      ))}
    </ul>
  );
});
