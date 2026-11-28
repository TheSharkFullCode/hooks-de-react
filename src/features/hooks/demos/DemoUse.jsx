import { Suspense, use, useState } from 'react';
import { esperar } from '../../../utils/esperar';
import c from '../../../components/ui/Controles.module.css';

const USUARIOS = ['Ana', 'Luis', 'Marta', 'Carlos'];

async function cargarUsuario(id) {
  await esperar(1200);
  return { nombre: USUARIOS[id % USUARIOS.length], puntos: 70 + ((id * 7) % 30) };
}

// use() lee la promesa; mientras no se resuelve, <Suspense> enseña el fallback
function Perfil({ promesa }) {
  const usuario = use(promesa);
  return (
    <p className={c.salida}>
      👤 {usuario.nombre} · {usuario.puntos} puntos
    </p>
  );
}

export function DemoUse() {
  const [promesa, setPromesa] = useState(null);
  const [id, setId] = useState(0);

  const cargar = () => {
    setPromesa(cargarUsuario(id));
    setId((n) => n + 1);
  };

  return (
    <div className={c.stack}>
      <div className={c.row}>
        <button type="button" className={c.btn} onClick={cargar}>Cargar usuario</button>
      </div>
      {promesa && (
        <Suspense fallback={<p className={c.nota}>⏳ Cargando usuario…</p>}>
          <Perfil promesa={promesa} />
        </Suspense>
      )}
    </div>
  );
}
