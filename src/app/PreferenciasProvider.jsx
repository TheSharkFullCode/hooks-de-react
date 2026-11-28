import { useTheme } from '../hooks/useTheme';
import { useBrandColor } from '../hooks/useBrandColor';
import { PreferenciasContext } from './PreferenciasContext';

// React 19: el contexto se usa directamente como proveedor, sin .Provider
export function PreferenciasProvider({ children }) {
  const { theme, toggleTheme } = useTheme();
  const [brand, setBrand] = useBrandColor();

  return (
    <PreferenciasContext value={{ theme, toggleTheme, brand, setBrand }}>
      {children}
    </PreferenciasContext>
  );
}
