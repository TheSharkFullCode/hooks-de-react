import { useEffect, useEffectEvent } from 'react';

// Atajo de teclado global. useEffectEvent lee siempre el callback más
// reciente, así el atajo se registra UNA vez y no en cada render.
export function useKeyboardShortcut(key, callback, { ctrlOrMeta = false, enabled = true } = {}) {
  const alPulsar = useEffectEvent((event) => callback(event));

  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event) => {
      const conModificador = event.ctrlKey || event.metaKey;
      if (conModificador !== ctrlOrMeta) return;
      if (event.key.toLowerCase() !== key.toLowerCase()) return;
      event.preventDefault();
      alPulsar(event);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [key, ctrlOrMeta, enabled]);
}
