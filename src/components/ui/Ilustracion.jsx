import { ILUSTRACIONES } from '../../data/ilustraciones';

// Única puerta para mostrar ilustraciones: el alt sale del catálogo.
export function Ilustracion({ id, className }) {
  const ilustracion = ILUSTRACIONES[id];
  if (!ilustracion) return null;

  return (
    <img
      src={ilustracion.src}
      alt={ilustracion.alt}
      className={className}
      width="400"
      height="320"
      decoding="async"
    />
  );
}
