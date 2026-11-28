import { useRef } from 'react';
import c from '../../../components/ui/Controles.module.css';

export function DemoUseRef() {
  const inputRef = useRef(null);

  return (
    <div className={c.stack}>
      <input ref={inputRef} className={c.input} defaultValue="Selecciona o enfócame desde un botón" />
      <div className={c.row}>
        <button type="button" className={c.btn} onClick={() => inputRef.current?.focus()}>
          Enfocar
        </button>
        <button type="button" className={c.btnSecondary} onClick={() => inputRef.current?.select()}>
          Seleccionar texto
        </button>
        <button
          type="button"
          className={c.btnSecondary}
          onClick={() => {
            inputRef.current.value = '';
            inputRef.current.focus();
          }}
        >
          Vaciar
        </button>
      </div>
      <p className={c.nota}>Los botones tocan el &lt;input&gt; real del DOM sin provocar ningún re-render.</p>
    </div>
  );
}
