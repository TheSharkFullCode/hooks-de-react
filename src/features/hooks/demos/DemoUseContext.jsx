import { createContext, useContext, useState } from 'react';
import c from '../../../components/ui/Controles.module.css';

const IdiomaContext = createContext('es');
const SALUDOS = { es: '¡Hola!', en: 'Hello!', fr: 'Bonjour !', pt: 'Olá!' };

// Este componente está 2 niveles por debajo y NO recibe props
function Saludo() {
  const idioma = useContext(IdiomaContext);
  return <span className={c.valorGrande}>{SALUDOS[idioma]}</span>;
}

function Tarjeta() {
  return (
    <div className={c.salida}>
      &lt;Tarjeta&gt; → &lt;Saludo&gt; lee el contexto: <Saludo />
    </div>
  );
}

export function DemoUseContext() {
  const [idioma, setIdioma] = useState('es');

  return (
    <div className={c.stack}>
      <div className={c.pillGroup}>
        {Object.keys(SALUDOS).map((clave) => (
          <button
            key={clave}
            type="button"
            className={`${c.pill} ${idioma === clave ? c.pillActive : ''}`}
            onClick={() => setIdioma(clave)}
          >
            {clave.toUpperCase()}
          </button>
        ))}
      </div>
      <IdiomaContext value={idioma}>
        <Tarjeta />
      </IdiomaContext>
    </div>
  );
}
