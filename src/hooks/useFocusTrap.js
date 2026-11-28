import { useEffect } from 'react';

const ENFOCABLES = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

// Mantiene el foco del teclado DENTRO de un elemento (un modal) y,
// al cerrarlo, lo devuelve a donde estaba antes.
export function useFocusTrap(ref) {
  useEffect(() => {
    const contenedor = ref.current;
    if (!contenedor) return;
    const anterior = document.activeElement;

    const handleKeyDown = (event) => {
      if (event.key !== 'Tab') return;
      const elementos = [...contenedor.querySelectorAll(ENFOCABLES)].filter((el) => !el.disabled);
      if (elementos.length === 0) return;
      const primero = elementos[0];
      const ultimo = elementos.at(-1);

      if (event.shiftKey && document.activeElement === primero) {
        event.preventDefault();
        ultimo.focus();
      } else if (!event.shiftKey && document.activeElement === ultimo) {
        event.preventDefault();
        primero.focus();
      }
    };

    contenedor.addEventListener('keydown', handleKeyDown);
    return () => {
      contenedor.removeEventListener('keydown', handleKeyDown);
      anterior?.focus?.();
    };
  }, [ref]);
}
