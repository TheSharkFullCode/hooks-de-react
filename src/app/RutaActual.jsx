import { AprendePage } from '../features/aprende/AprendePage';
import { HooksPage } from '../features/hooks/HooksPage';
import { CssModulesPage } from '../features/css-modules/CssModulesPage';
import { JsEsencialPage } from '../features/js-esencial/JsEsencialPage';
import { ProyectosPage } from '../features/proyectos/ProyectosPage';
import { NotFoundPage } from '../features/not-found/NotFoundPage';

// Qué página pinta cada sección. Si la ruta no existe: página 404.
const PAGINAS = {
  aprende: AprendePage,
  hooks: HooksPage,
  'css-modules': CssModulesPage,
  'js-esencial': JsEsencialPage,
  proyectos: ProyectosPage,
};

export function RutaActual({ seccion, parametro, onNavegar }) {
  const Pagina = PAGINAS[seccion] ?? NotFoundPage;
  return <Pagina parametro={parametro} onNavegar={onNavegar} />;
}
