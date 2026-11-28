import { useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';

// Color de marca elegido por el usuario. Se guarda en localStorage y se
// aplica en --brand-user; tokens.css lo aclara solo en modo oscuro.
export function useBrandColor() {
  const [brand, setBrand] = useLocalStorage('react-guide-brand', null);

  useEffect(() => {
    const estilo = document.documentElement.style;
    if (brand) estilo.setProperty('--brand-user', brand);
    else estilo.removeProperty('--brand-user');
  }, [brand]);

  return [brand, setBrand];
}
