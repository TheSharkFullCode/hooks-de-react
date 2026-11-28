# 🏗️ ARQUITECTURA · useCustom-Hooks v2

## Flujo de una visita
1. `index.html` aplica el tema y el color guardados antes de pintar.
2. `main.jsx` carga `tokens.css` → `colores.css` → `global.css` y monta `<App />`.
3. `App` lee la URL con `useHashRoute` (`#/hooks/useEffect` → `seccion = 'hooks'`, `parametro = 'useEffect'`).
4. `RutaActual` elige la página. `<main data-color="...">` pinta la zona con el color de la sección.
5. Cada página se compone de piezas de `components/ui/` y de su propia carpeta en `features/`.

## Carpetas y archivos
### `src/app/`
| Archivo | Qué hace |
|---|---|
| `App.jsx` | Estructura: Navbar + Sidebar + main + PageNav + Footer + SearchModal. Atajo `Ctrl+K`. Sube arriba al cambiar de ruta |
| `RutaActual.jsx` | Mapa sección → página. Si no existe, `NotFoundPage` |
| `PreferenciasContext.js` | `createContext` con tema y color de marca |
| `PreferenciasProvider.jsx` | Junta `useTheme` y `useBrandColor` y los da a toda la app (`<Context value>` de React 19) |

### `src/layouts/`
| Archivo | Qué hace |
|---|---|
| `Navbar.jsx` | Cabecera fija de cristal (`backdrop-filter`), subrayado animado, botón de tema y de menú móvil |
| `Logo.jsx` | Logo SVG con degradado que gira al pasar el ratón |
| `Sidebar.jsx` + `SidebarHooks.jsx` | Menú lateral por grupos; en Hooks despliega los 20. En móvil es un cajón con fondo oscuro y se cierra con Escape |
| `SearchModal.jsx` | Buscador: tildes ignoradas, flechas ↑↓, Enter, Escape, foco atrapado |
| `PageNav.jsx` | Sección anterior / siguiente |
| `Footer.jsx` | Pie con secciones, GitHub y firma |
| `Pagina.module.css` | `.page`, `.seccion`, `.sectionTitle`, `.texto`, `.grid` comunes |

### `src/features/`
| Carpeta | Contenido |
|---|---|
| `aprende/` | `AprendePage`, `HeroPortada` (manchas de color animadas), `ReglasHooks`, `DemoMeGusta`, `TarjetasSecciones` (post-its) |
| `hooks/` | `HooksPage` (catálogo o ficha), `CatalogoHooks`, `HookCard`, `HookDetail`, `HookVecinos`, `demos/` (una demo por hook + `ListaLenta` + `index.js`) |
| `css-modules/` | `CssModulesPage`, `Boton` + `Boton.module.css` (el que se explica), `DemoBoton`, `codigoBoton.js` |
| `js-esencial/` | `JsEsencialPage`, `DemoArrays`, `DemoStrings`, `DemoVariablesCss`, `contenido.js` |
| `proyectos/` | `ProyectosPage`, `GestorTareas`, `Carrito` + `carritoReducer.js`, `EditorTema` |
| `not-found/` | Página 404 |

## Conceptos usados (explicados fácil)
- **`useSyncExternalStore`**: conecta React con algo que vive fuera (aquí, el `#` de la URL y el tamaño de ventana).
- **`useEffectEvent`**: una función que siempre ve los valores más nuevos sin obligar a re-suscribir el efecto.
- **`use(Context)`**: lee un contexto; a diferencia de `useContext`, se puede llamar dentro de un `if`.
- **`<Context value>`**: en React 19 ya no hace falta `.Provider`.
- **`data-color` + `--accent`**: cada zona declara su color una vez y todo lo de dentro lo hereda.
- **`color-mix()`**: mezcla colores en CSS; sirve para las versiones suaves y para aclarar la marca en oscuro.
- **SOLID en pequeño**: cada componente hace una cosa; añadir hooks, secciones o productos se hace en datos, no tocando componentes.
