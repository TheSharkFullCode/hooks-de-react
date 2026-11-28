import { useActionState } from 'react';
import { esperar } from '../../../utils/esperar';
import c from '../../../components/ui/Controles.module.css';

// La acción recibe el estado anterior y los datos del formulario
async function registrar(_anterior, formData) {
  await esperar(1000);
  const nombre = formData.get('nombre').trim();
  const email = formData.get('email').trim();
  if (!nombre) return { ok: false, mensaje: 'El nombre es obligatorio.' };
  if (!email.includes('@')) return { ok: false, mensaje: 'Ese email no parece válido.' };
  return { ok: true, mensaje: `¡Bienvenido, ${nombre}! Te hemos apuntado.` };
}

export function DemoUseActionState() {
  const [estado, formAction, isPending] = useActionState(registrar, null);

  return (
    <form action={formAction} className={c.stack}>
      <input name="nombre" className={c.input} placeholder="Nombre" />
      <input name="email" className={c.input} placeholder="email@ejemplo.com" />
      <div className={c.row}>
        <button type="submit" className={c.btn} disabled={isPending}>
          {isPending ? 'Enviando…' : 'Registrarme'}
        </button>
        {estado && <span className={estado.ok ? c.ok : c.error}>{estado.mensaje}</span>}
      </div>
      <p className={c.nota}>Sin useState para «cargando» ni para el error: useActionState lo gestiona todo.</p>
    </form>
  );
}
