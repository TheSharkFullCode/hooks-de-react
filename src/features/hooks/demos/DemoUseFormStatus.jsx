import { useState } from 'react';
import { useFormStatus } from 'react-dom';
import { esperar } from '../../../utils/esperar';
import c from '../../../components/ui/Controles.module.css';

// Botón reutilizable: lee el estado del <form> padre sin recibir props
function BotonEnviar() {
  const { pending, data } = useFormStatus();
  return (
    <button type="submit" className={c.btn} disabled={pending}>
      {pending ? `Buscando ${data.get('ciudad')}…` : 'Ver el tiempo'}
    </button>
  );
}

export function DemoUseFormStatus() {
  const [resultado, setResultado] = useState('');

  const buscar = async (formData) => {
    await esperar(1500);
    setResultado(`En ${formData.get('ciudad')} hace sol y 24 °C ☀️ (dato inventado)`);
  };

  return (
    <form action={buscar} className={c.stack}>
      <div className={c.row}>
        <input name="ciudad" className={`${c.input} ${c.crece}`} defaultValue="Madrid" />
        <BotonEnviar />
      </div>
      {resultado && <p className={c.salida}>{resultado}</p>}
    </form>
  );
}
