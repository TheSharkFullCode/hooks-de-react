import { useImperativeHandle, useRef } from 'react';
import c from '../../../components/ui/Controles.module.css';

// React 19: ref llega como una prop normal, sin forwardRef
function CampoEspecial({ ref }) {
  const inputRef = useRef(null);

  // El padre solo ve estos 3 métodos, no el <input> entero
  useImperativeHandle(ref, () => ({
    enfocar: () => inputRef.current?.focus(),
    vaciar: () => {
      inputRef.current.value = '';
    },
    gritar: () => {
      inputRef.current.value = inputRef.current.value.toUpperCase();
    },
  }));

  return <input ref={inputRef} className={c.input} defaultValue="hola desde el hijo" />;
}

export function DemoUseImperativeHandle() {
  const campoRef = useRef(null);

  return (
    <div className={c.stack}>
      <CampoEspecial ref={campoRef} />
      <div className={c.row}>
        <button type="button" className={c.btn} onClick={() => campoRef.current.enfocar()}>enfocar()</button>
        <button type="button" className={c.btnSecondary} onClick={() => campoRef.current.gritar()}>gritar()</button>
        <button type="button" className={c.btnSecondary} onClick={() => campoRef.current.vaciar()}>vaciar()</button>
      </div>
    </div>
  );
}
