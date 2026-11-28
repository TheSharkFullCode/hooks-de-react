import { CatalogoHooks } from './CatalogoHooks';
import { HookDetail } from './HookDetail';

// #/hooks → catálogo · #/hooks/useEffect → ficha de ese hook
export function HooksPage({ parametro, onNavegar }) {
  return parametro ? (
    <HookDetail id={parametro} onNavegar={onNavegar} />
  ) : (
    <CatalogoHooks onNavegar={onNavegar} />
  );
}
