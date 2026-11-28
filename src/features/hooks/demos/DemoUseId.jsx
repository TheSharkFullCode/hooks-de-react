import { useId } from 'react';
import c from '../../../components/ui/Controles.module.css';

// El mismo componente usado 2 veces: cada uno recibe un id distinto
function Campo({ etiqueta, tipo }) {
  const id = useId();
  return (
    <div className={c.stack}>
      <label htmlFor={id} className={c.label}>
        {etiqueta} <code>id="{id}"</code>
      </label>
      <input id={id} type={tipo} className={c.input} />
    </div>
  );
}

export function DemoUseId() {
  return (
    <div className={c.stack}>
      <Campo etiqueta="Email" tipo="email" />
      <Campo etiqueta="Contraseña" tipo="password" />
      <p className={c.nota}>Pulsa en una etiqueta: enfoca su propio input gracias al id único.</p>
    </div>
  );
}
