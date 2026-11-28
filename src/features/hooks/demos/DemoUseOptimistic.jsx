import { useOptimistic, useState } from 'react';
import { esperar } from '../../../utils/esperar';
import c from '../../../components/ui/Controles.module.css';

export function DemoUseOptimistic() {
  const [mensajes, setMensajes] = useState([{ id: 1, texto: '¡Hola! Escribe algo 👋' }]);
  const [optimistas, anadirOptimista] = useOptimistic(mensajes, (actuales, texto) => [
    ...actuales,
    { id: `temp-${actuales.length}`, texto, enviando: true },
  ]);

  const enviar = async (formData) => {
    const texto = formData.get('texto').trim();
    if (!texto) return;
    anadirOptimista(texto); // aparece YA en pantalla
    await esperar(1500); // "servidor" lento
    if (texto.toLowerCase().includes('fallo')) return; // si falla, React lo quita solo
    setMensajes((m) => [...m, { id: m.length + 1, texto }]);
  };

  return (
    <div className={c.stack}>
      <ul className={c.lista}>
        {optimistas.map((m) => (
          <li key={m.id} className={c.item}>
            <span>{m.texto}</span>
            <small className={m.enviando ? c.label : c.ok}>{m.enviando ? 'enviando…' : '✓ enviado'}</small>
          </li>
        ))}
      </ul>
      <form action={enviar} className={c.row}>
        <input name="texto" className={`${c.input} ${c.crece}`} placeholder="Mensaje (escribe «fallo» para simular un error)" />
        <button type="submit" className={c.btn}>Enviar</button>
      </form>
    </div>
  );
}
