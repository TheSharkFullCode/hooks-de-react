# 📌 LEEME PRIMERO · useCustom-Hooks

> **Para cualquier IA:** lee este archivo ENTERO antes de modificar nada. Aquí está todo lo necesario
> para trabajar en el proyecto sin leer el código entero. Al terminar un cambio, **actualiza este
> archivo** (y `HOJA_DE_RUTA.md` si cambia lo pendiente).

## 1. Ficha rápida
| Campo | Valor |
|---|---|
| Nombre | useCustom-Hooks |
| Repo · rama | [TheSharkFullCode/hooks-de-react](https://github.com/TheSharkFullCode/hooks-de-react) · `main` |
| Carpeta local | `OneDrive\Escritorio\Gamma tech\PROYECTOS REACT-PORTAFOLIOS\useCustom-Hooks` |
| URL publicada | Sin desplegar |
| Autor | Oscar Rodríguez |
| Versión actual | **v2.0.0** · 28/11/2026 |
| Estado | v2 terminada: rediseño completo, 20 demos, URLs propias, lint y build sin errores |

## 2. De qué trata
- **Qué es, en una frase:** guía interactiva en español para aprender React 19: los 20 hooks con
  una demo en vivo cada uno, CSS Modules, JavaScript esencial y 3 mini proyectos.
- **Para quién es:** para Oscar (estudio y portfolio) y para cualquiera que empiece con React.
- **Idea principal:** teoría corta + código copiable + demo que se puede tocar. «Tocas, rompes y entiendes».
- **Argumentos clave:**
  1. Cada hook tiene su propia URL (`#/hooks/useEffect`) con firma, teoría, código y demo real.
  2. Diseño moderno con un color por sección (arco iris) e ilustraciones SVG propias.
  3. La propia web usa lo que enseña: custom hooks, `use()`, contexto sin `.Provider`, `useSyncExternalStore`, CSS Modules.
- **Tono de los textos:** cercano, claro, en español de España y orientado a la práctica.
- **Lo que NO es:** no es un curso completo de JavaScript y no tiene backend.

## 3. Cómo arrancarla
| Comando | Para qué |
|---|---|
| `npm install` | La primera vez **y después de esta v2** (se añadió `lucide-react`) |
| `npm run dev` | Desarrollo en `http://localhost:5173` |
| `npm run build` | Versión final en `dist/` |
| `npm run lint` | ESLint (debe dar 0 errores) |
| `npm run preview` | Ver la versión de `dist/` |

## 4. Tecnologías y versiones
React **19.3.1** · Vite **8.4.0** · `lucide-react` 1.83 (iconos) · CSS Modules + variables CSS ·
Google Fonts: Inter, Space Grotesk y JetBrains Mono · ESLint 10 con `eslint-plugin-react-hooks` 7.
**Sin React Router**: la navegación va por el `#` de la URL con un custom hook.

## 5. Reglas del proyecto (no romperlas)
- Estilos siempre con **CSS Modules** (`*.module.css`). Colores, fuentes y medidas **solo** con los
  tokens de `src/styles/tokens.css`. Ningún color escrito a mano en un componente.
- El color de cada zona sale de `data-color="..."` (ver §11). Los componentes solo usan `var(--accent)`.
- `style={{ }}` en línea solo para **pasar variables CSS** (`--card-accent`, `--puntos`, `--hecho`), nunca estilos.
- Datos y textos largos fuera de los componentes (`src/data/`, `src/config/` o un `.js` dentro de la feature).
- Un archivo `.jsx` solo exporta componentes (si no, se rompe la recarga en caliente de Vite).
- Imágenes solo con `<Ilustracion id="..." />` y el catálogo `src/data/ilustraciones.js` (el `alt` sale de ahí).
- Hooks siempre en el nivel superior (salvo `use()`). Nada de `setState` directo dentro de un `useEffect`.
- Accesibilidad: foco visible, `aria-*` en botones de icono, `prefers-reduced-motion` respetado.
- Cero errores en `npm run lint` y en `npm run build`.
- Firma del proyecto: solo **Oscar Rodríguez**.

## 6. Mapa de pantallas y rutas
| Ruta (URL) | Componente | Qué muestra |
|---|---|---|
| `#/aprende` (o sin `#`) | `features/aprende/AprendePage.jsx` | Portada con hero, qué es React, reglas de los hooks, demo `useState`, tarjetas post-it |
| `#/hooks` | `features/hooks/CatalogoHooks.jsx` | Catálogo de 20 hooks con buscador y filtro por categoría (cada categoría con su color) |
| `#/hooks/<id>` | `features/hooks/HookDetail.jsx` | Ficha del hook: firma, teoría, código, **demo en vivo** y hook anterior/siguiente |
| `#/css-modules` | `features/css-modules/CssModulesPage.jsx` | Teoría y el `Boton` real con variantes `primary` / `outline` / `ghost` y tamaños |
| `#/js-esencial` | `features/js-esencial/JsEsencialPage.jsx` | Arrays (filter, sort, map, reduce), strings y variables CSS dinámicas |
| `#/proyectos` | `features/proyectos/ProyectosPage.jsx` | Lista de tareas, carrito con `useReducer` y editor del color de marca |
| cualquier otra | `features/not-found/NotFoundPage.jsx` | 404 animada |

- **Fuente de verdad de la navegación:** `SECCIONES` en `src/config/secciones.js`. De ahí salen el
  menú superior, el lateral, el buscador, el pie y los enlaces anterior/siguiente.
- `src/app/RutaActual.jsx` decide qué página se pinta para cada sección.

## 7. Cómo está construida
```
URL (#/hooks/useEffect) → useHashRoute → App → RutaActual → features/<sección>/… → components/ui/
                                         ↑ PreferenciasProvider (tema + color de marca)
```
```
src/
├── app/         App, RutaActual, PreferenciasContext + PreferenciasProvider
├── assets/      ilustraciones/*.svg (propias)
├── components/ui/  Badge, Callout, CodeBlock, DemoBox, Ilustracion, PageHeader, Toc, Controles.module.css
├── config/      secciones.js (navegación) · categorias.js (color de cada categoría de hook)
├── data/        hooksData, indiceBusqueda, ilustraciones, usuarios, productos
├── features/    aprende · hooks (+ demos/) · css-modules · js-esencial · proyectos · not-found
├── hooks/       useHashRoute, useTheme, useBrandColor, useLocalStorage, useDebounce, useKeyboardShortcut, useFocusTrap
├── layouts/     Navbar, Logo, Sidebar, SidebarHooks, SearchModal, PageNav, Footer, Pagina.module.css
├── styles/      tokens.css · colores.css · global.css
├── utils/       esperar, calculos, filtrarIndice, resaltarCodigo
└── main.jsx
```
Más detalle de cada archivo en `docs/ARQUITECTURA.md`.

## 8. Datos y modelos
| Archivo | Qué contiene | Lo usa |
|---|---|---|
| `src/data/hooksData.js` | `HOOKS_DATA` (20 hooks: id, name, category, badge, signature, summary, theory, code) y `HOOK_CATEGORIES` | Catálogo, ficha, menú lateral, buscador |
| `src/data/indiceBusqueda.js` | `INDICE_BUSQUEDA`, **generado solo** desde secciones + hooks + temas | `SearchModal` |
| `src/data/ilustraciones.js` | Catálogo `{ id: { src, alt } }` | `Ilustracion` |
| `src/data/usuarios.js` | `USUARIOS`, `ROLES`, `ORDENES` | `DemoArrays` |
| `src/data/productos.js` | `PRODUCTOS` y `formatearEuros()` | `Carrito` |
| `src/features/hooks/demos/index.js` | `DEMOS`: id del hook → componente de su demo | `HookDetail` |

## 9. Servicios y estado
| Hook | Expone | Lo usan |
|---|---|---|
| `useHashRoute` | `{ seccion, parametro, navegar }` (con `useSyncExternalStore` sobre `hashchange`) | `App` |
| `useTheme` | `{ theme, toggleTheme }` · `localStorage`: `react-guide-theme` | `PreferenciasProvider` |
| `useBrandColor` | `[brand, setBrand]` · `localStorage`: `react-guide-brand` → `--brand-user` | `PreferenciasProvider` |
| `useLocalStorage` | `[value, setValue]` | `GestorTareas` (`react-guide-tasks`), `useBrandColor` |
| `useDebounce` | valor retrasado | `SearchModal`, `DemoCustomHooks` |
| `useKeyboardShortcut` | atajo global con `useEffectEvent`; opción `enabled` | `Ctrl+K` en `App`, `Escape` en `Sidebar` |
| `useFocusTrap` | mantiene el Tab dentro de un modal y devuelve el foco al cerrar | `SearchModal` |
| `PreferenciasContext` | `{ theme, toggleTheme, brand, setBrand }` (se lee con `use()`) | `Navbar`, `EditorTema` |

El carrito guarda en `localStorage` (`react-guide-cart`) con `useReducer` + `carritoReducer.js`.

## 10. Componentes reutilizables (`src/components/ui/`)
| Componente | Entradas | Para qué |
|---|---|---|
| `PageHeader` | `migas`, `titulo`, `entradilla`, `ilustracion` | Cabecera de cada página |
| `Toc` | `items: [{ id, label }]` | Índice «En esta página» (botones con scroll, no `#anclas`) |
| `CodeBlock` | `code`, `title` | Bloque de código oscuro con botón Copiar y **colores de sintaxis** (`utils/resaltarCodigo.js` + tokens `--code-*`) |
| `DemoBox` | `title`, `children` | Caja «En vivo» de las demos |
| `Callout` | `type` (`info` / `tip` / `warning`), `title` | Avisos con icono |
| `Badge` | `color?` | Etiquetas |
| `Ilustracion` | `id`, `className` | Única puerta para imágenes |
| `Controles.module.css` | `.btn`, `.btnSecondary`, `.input`, `.pill`, `.salida`, `.lista`… | Controles comunes de páginas y demos |

## 11. Variables de diseño (tokens)
- `tokens.css`: fondos, textos, bordes, `--brand` (por defecto `#4f46e5`; en oscuro se aclara con `color-mix`),
  **arco iris de secciones** (`--c-aprende` violeta, `--c-hooks` cian, `--c-css` rosa, `--c-js` ámbar,
  `--c-proyectos` verde), un color por categoría de hook (`--c-estado`, `--c-efectos`, `--c-react19`…),
  `--gradient-rainbow`, fuentes, radios, sombras y `--ease-spring`.
- `colores.css`: `[data-color='hooks'] { --accent: var(--c-hooks) }` etc., y calcula `--accent-soft`,
  `--accent-border`, `--accent-glow` y `--accent-text`.
- Tema oscuro: `[data-theme='dark']`. El script de `index.html` lo aplica **antes** de pintar (sin destello).

## 12. Imágenes y recursos
- Ilustraciones SVG propias en `src/assets/ilustraciones/` (aprende, hooks, css, js, proyectos, perdido).
- Iconos: `lucide-react`. Logo y favicon propios (gancho con degradado) en `layouts/Logo.jsx` y `public/favicon.svg`.
- Metadatos SEO y Open Graph en `index.html`.

## 13. Cómo cambiar cosas (recetas)
| Quiero… | Toco solo… |
|---|---|
| Añadir un hook | `src/data/hooksData.js` + su demo en `features/hooks/demos/` + una línea en `demos/index.js` (aparece solo en catálogo, menú y buscador) |
| Añadir una sección | `src/config/secciones.js` + su página en `features/` + una línea en `app/RutaActual.jsx` + su color en `tokens.css` y `colores.css` |
| Cambiar colores o fuentes | `src/styles/tokens.css` |
| Añadir un tema al buscador | `TEMAS` en `src/data/indiceBusqueda.js` |
| Añadir una ilustración | el `.svg` en `src/assets/ilustraciones/` + su entrada en `src/data/ilustraciones.js` |
| Añadir un producto al carrito | `src/data/productos.js` |

## 14. Decisiones importantes (y por qué)
- **Rutas con `#` y `useHashRoute`** en vez de React Router → cada sección y cada hook tienen URL propia,
  funciona en cualquier hosting estático sin configurar redirecciones y no añade dependencias.
- **El buscador se monta solo cuando está abierto** → su estado se reinicia solo (arregla el error de lint
  de `setQuery('')` dentro de un `useEffect`).
- **`SECCIONES` como única fuente** de la navegación (arregla el export de `SIDEBAR_GROUPS` que rompía la recarga en caliente).
- **Color de marca en `--brand-user`** y `--brand` calculado en `tokens.css` → el editor ya no estropea el modo oscuro y se guarda.
- **Demos de rendimiento con trabajo pesado puro** (`utils/calculos.js`) para que se note de verdad la diferencia con `useMemo`, `useTransition` y `useDeferredValue`.

## 15. Lo que NO se debe tocar
- El script de `index.html` que pone `data-theme` antes de pintar (si se quita, vuelve el destello).
- Las reglas `[data-theme='dark']` de `tokens.css` sin probar los dos temas.
- Las claves de `localStorage` (`react-guide-*`): si cambian, los usuarios pierden lo guardado.

## 16. Estado y pendientes
- **Hecho (v2):** rediseño con arco iris e ilustraciones, cabecera de cristal, post-its animados, 20 demos
  reales, URL por hook, buscador que lleva a cada hook (flechas + Enter, foco atrapado), anterior/siguiente,
  índice por página, pie, 404, carrito, tema y color persistentes, responsive, SEO, plantilla de Vite eliminada.
- **Pendiente:** ver `docs/HOJA_DE_RUTA.md` (subir a GitHub, desplegar, tests).

## 17. Documentos relacionados
- `docs/LEEME_PRIMERO.md` — este archivo.
- `docs/ARQUITECTURA.md` — qué hace cada archivo y conceptos usados.
- `docs/HOJA_DE_RUTA.md` — lo hecho y lo pendiente.
