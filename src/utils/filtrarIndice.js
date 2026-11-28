import { INDICE_BUSQUEDA } from '../data/indiceBusqueda';

// "Reducción" de tildes y mayúsculas: "efécto" encuentra "useEffect"
const normalizar = (texto) =>
  texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

// Cada palabra escrita tiene que aparecer en el título o en la etiqueta
export function filtrarIndice(consulta) {
  const palabras = normalizar(consulta).split(/\s+/).filter(Boolean);
  if (palabras.length === 0) return INDICE_BUSQUEDA;

  return INDICE_BUSQUEDA.filter((item) => {
    const texto = normalizar(`${item.titulo} ${item.etiqueta}`);
    return palabras.every((p) => texto.includes(p));
  });
}
