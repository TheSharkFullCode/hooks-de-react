export const HOOK_CATEGORIES = [
  'Todos',
  'Estado',
  'Contexto',
  'Referencias',
  'Efectos',
  'Rendimiento',
  'React 19',
  'Utilidad',
  'Custom Hooks',
];

export const HOOKS_DATA = [
  {
    id: 'useState',
    name: 'useState',
    category: 'Estado',
    badge: 'Esencial',
    signature: 'const [state, setState] = useState(initialState)',
    summary: 'Añade una variable de estado local a un componente funcional.',
    theory:
      'Cuando llamas a setState, React programa un nuevo renderizado con el valor actualizado. Si el nuevo estado depende del anterior, usa una función actualizadora: setCount(c => c + 1).',
    code: `import { useState } from 'react';

function Contador() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(c => c + 1)}>
      Clicks: {count}
    </button>
  );
}`,
  },
  {
    id: 'useReducer',
    name: 'useReducer',
    category: 'Estado',
    badge: 'Estado complejo',
    signature: 'const [state, dispatch] = useReducer(reducer, initialArg)',
    summary: 'Gestiona estado complejo mediante una función reductora pura (acción -> nuevo estado).',
    theory:
      'Ideal cuando tienes múltiples sub-valores o transiciones de estado que dependen unas de otras. Centraliza la lógica fuera del componente.',
    code: `function reducer(state, action) {
  switch (action.type) {
    case 'increment': return { count: state.count + 1 };
    case 'reset': return { count: 0 };
    default: return state;
  }
}
const [state, dispatch] = useReducer(reducer, { count: 0 });`,
  },
  {
    id: 'useContext',
    name: 'useContext',
    category: 'Contexto',
    badge: 'Datos globales',
    signature: 'const value = useContext(MyContext)',
    summary: 'Lee y se suscribe a un Contexto sin necesidad de pasar props nivel por nivel (prop drilling).',
    theory:
      'Busca el Provider más cercano por encima del componente. En React 19 también puedes usar <MyContext value={...}> directamente sin .Provider.',
    code: `const ThemeContext = createContext('light');

function Boton() {
  const theme = useContext(ThemeContext);
  return <span data-theme={theme}>Tema actual: {theme}</span>;
}`,
  },
  {
    id: 'useRef',
    name: 'useRef',
    category: 'Referencias',
    badge: 'DOM / Mutable',
    signature: 'const ref = useRef(initialValue)',
    summary: 'Mantiene un valor mutable (.current) entre renderizados sin provocar re-renders.',
    theory:
      'Tiene dos usos principales: 1) Acceder directamente a nodos del DOM (ej. inputRef.current.focus()). 2) Guardar IDs de timers o valores previos.',
    code: `const inputRef = useRef(null);

function enfocar() {
  inputRef.current?.focus();
}`,
  },
  {
    id: 'useImperativeHandle',
    name: 'useImperativeHandle',
    category: 'Referencias',
    badge: 'Avanzado',
    signature: 'useImperativeHandle(ref, createHandle, deps?)',
    summary: 'Personaliza el objeto expuesto a un componente padre cuando usa ref.',
    theory:
      'En React 19, ref ya se pasa como prop normal sin necesidad de forwardRef. Úsalo para exponer solo métodos concretos como focus() o reset().',
    code: `function CustomInput({ ref }) {
  const localRef = useRef(null);
  useImperativeHandle(ref, () => ({
    focus: () => localRef.current?.focus(),
  }));
  return <input ref={localRef} />;
}`,
  },
  {
    id: 'useEffect',
    name: 'useEffect',
    category: 'Efectos',
    badge: 'Esencial',
    signature: 'useEffect(setup, dependencies?)',
    summary: 'Sincroniza un componente con un sistema externo (APIs, eventos, timers, localStorage).',
    theory:
      'Se ejecuta después del renderizado. Devuelve siempre una función de limpieza (cleanup) si suscribes eventos o timers para evitar fugas de memoria.',
    code: `useEffect(() => {
  const id = setInterval(() => console.log('tick'), 1000);
  return () => clearInterval(id); // Limpieza
}, []);`,
  },
  {
    id: 'useLayoutEffect',
    name: 'useLayoutEffect',
    category: 'Efectos',
    badge: 'DOM Síncrono',
    signature: 'useLayoutEffect(setup, dependencies?)',
    summary: 'Versión de useEffect que se ejecuta síncronamente antes de que el navegador pinte la pantalla.',
    theory:
      'Úsalo solo cuando necesites medir el DOM (getBoundingClientRect) y ajustar el layout antes de que el usuario vea un parpadeo visual.',
    code: `useLayoutEffect(() => {
  const { height } = boxRef.current.getBoundingClientRect();
  setTooltipHeight(height);
}, []);`,
  },
  {
    id: 'useInsertionEffect',
    name: 'useInsertionEffect',
    category: 'Efectos',
    badge: 'Librerías CSS',
    signature: 'useInsertionEffect(setup, dependencies?)',
    summary: 'Pensado para autores de librerías CSS-in-JS para inyectar estilos antes de cualquier lectura de layout.',
    theory:
      'Se dispara antes de useLayoutEffect. En aplicaciones normales no suele ser necesario si usas CSS Modules.',
    code: `useInsertionEffect(() => {
  // Inyectar <style> en el head
}, []);`,
  },
  {
    id: 'useMemo',
    name: 'useMemo',
    category: 'Rendimiento',
    badge: 'Memoización',
    signature: 'const cachedValue = useMemo(calculateValue, deps)',
    summary: 'Guarda en caché el resultado de un cálculo costoso entre renderizados.',
    theory:
      'Solo recalcula cuando alguna dependencia cambia. No abuses de él para cálculos triviales; úsalo en filtrados grandes o transformaciones pesadas.',
    code: `const filtered = useMemo(
  () => items.filter(item => item.includes(query)),
  [items, query]
);`,
  },
  {
    id: 'useCallback',
    name: 'useCallback',
    category: 'Rendimiento',
    badge: 'Memoización',
    signature: 'const cachedFn = useCallback(fn, deps)',
    summary: 'Guarda en caché la definición de una función entre renderizados.',
    theory:
      'Útil cuando pasas callbacks a componentes hijos envueltos en React.memo o cuando la función es dependencia de un useEffect.',
    code: `const handleSave = useCallback((data) => {
  saveToApi(userId, data);
}, [userId]);`,
  },
  {
    id: 'useTransition',
    name: 'useTransition',
    category: 'Rendimiento',
    badge: 'Concurrencia',
    signature: 'const [isPending, startTransition] = useTransition()',
    summary: 'Marca actualizaciones de estado como no urgentes para mantener la interfaz fluida.',
    theory:
      'Permite que la escritura en un input siga siendo instantánea mientras React renderiza en segundo plano una lista pesada.',
    code: `const [isPending, startTransition] = useTransition();

function handleChange(e) {
  setInput(e.target.value); // Urgente
  startTransition(() => {
    setFilteredList(heavyFilter(e.target.value)); // Transición
  });
}`,
  },
  {
    id: 'useDeferredValue',
    name: 'useDeferredValue',
    category: 'Rendimiento',
    badge: 'Concurrencia',
    signature: 'const deferredValue = useDeferredValue(value)',
    summary: 'Pospone la actualización de una parte no crítica de la UI.',
    theory:
      'Similar a un debounce integrado en React, pero sin retardo fijo: se adapta a la velocidad del dispositivo del usuario.',
    code: `const deferredQuery = useDeferredValue(query);
// Pasamos deferredQuery a la lista pesada`,
  },
  {
    id: 'useActionState',
    name: 'useActionState',
    category: 'React 19',
    badge: 'Nuevo v19',
    signature: 'const [state, formAction, isPending] = useActionState(fn, initialState)',
    summary: 'Gestiona el estado, envío y carga pendiente de acciones de formularios asíncronos.',
    theory:
      'Reemplaza el patrón manual de isLoading + error + try/catch en formularios. Se conecta directamente al atributo action={<formAction>}.',
    code: `const [error, submitAction, isPending] = useActionState(
  async (prevState, formData) => {
    const name = formData.get('name');
    if (!name) return 'El nombre es obligatorio';
    return null;
  },
  null
);`,
  },
  {
    id: 'useOptimistic',
    name: 'useOptimistic',
    category: 'React 19',
    badge: 'Nuevo v19',
    signature: 'const [optimisticState, addOptimistic] = useOptimistic(state, updateFn)',
    summary: 'Muestra un estado optimista inmediato en la UI mientras una petición asíncrona está en curso.',
    theory:
      'Si la petición al servidor falla, React revierte automáticamente al estado real anterior.',
    code: `const [optimisticMsgs, addOptimistic] = useOptimistic(
  messages,
  (state, newMsg) => [...state, { text: newMsg, sending: true }]
);`,
  },
  {
    id: 'useFormStatus',
    name: 'useFormStatus',
    category: 'React 19',
    badge: 'Nuevo v19',
    signature: 'const { pending, data, method, action } = useFormStatus()',
    summary: 'Lee el estado de envío del <form> padre sin necesidad de pasar props.',
    theory:
      'Debe llamarse dentro de un componente hijo renderizado dentro del <form>. Ideal para botones de Submit reutilizables.',
    code: `import { useFormStatus } from 'react-dom';

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button disabled={pending}>{pending ? 'Enviando...' : 'Enviar'}</button>;
}`,
  },
  {
    id: 'use',
    name: 'use',
    category: 'React 19',
    badge: 'Nuevo v19',
    signature: 'const value = use(resource)',
    summary: 'Lee el valor de una Promesa o un Contexto. ¡Puede llamarse dentro de condicionales if!',
    theory:
      'A diferencia de los demás hooks, use() es flexible y puede usarse dentro de bucles o bloques if. Con Promesas se integra con <Suspense>.',
    code: `function Perfil({ userPromise, show }) {
  if (!show) return null;
  const user = use(userPromise); // Válido en React 19
  return <p>{user.name}</p>;
}`,
  },
  {
    id: 'useId',
    name: 'useId',
    category: 'Utilidad',
    badge: 'Accesibilidad',
    signature: 'const id = useId()',
    summary: 'Genera un ID único y estable entre servidor y cliente para atributos htmlFor y aria-*.',
    theory:
      'Nunca lo uses para generar keys en listas (.map). Úsalo exclusivamente para vincular etiquetas <label> con <input>.',
    code: `const id = useId();
return (
  <>
    <label htmlFor={id}>Email</label>
    <input id={id} type="email" />
  </>
);`,
  },
  {
    id: 'useSyncExternalStore',
    name: 'useSyncExternalStore',
    category: 'Utilidad',
    badge: 'Store externo',
    signature: 'const snapshot = useSyncExternalStore(subscribe, getSnapshot)',
    summary: 'Suscribe un componente a una fuente de datos externa a React (ej. navigator.onLine o Redux).',
    theory:
      'Garantiza lecturas consistentes sin "tearing" en renderizado concurrente.',
    code: `const isOnline = useSyncExternalStore(
  (cb) => {
    window.addEventListener('online', cb);
    return () => window.removeEventListener('online', cb);
  },
  () => navigator.onLine
);`,
  },
  {
    id: 'useDebugValue',
    name: 'useDebugValue',
    category: 'Utilidad',
    badge: 'DevTools',
    signature: 'useDebugValue(value, format?)',
    summary: 'Muestra una etiqueta personalizada para un Custom Hook dentro de React DevTools.',
    theory:
      'Ayuda a depurar Custom Hooks complejos sin afectar el rendimiento en producción.',
    code: `function useOnlineStatus() {
  const isOnline = true;
  useDebugValue(isOnline ? 'En línea' : 'Desconectado');
  return isOnline;
}`,
  },
  {
    id: 'customHooks',
    name: 'Custom Hooks (use*)',
    category: 'Custom Hooks',
    badge: 'Reutilización',
    signature: 'function useMiHook(param) { ... return [valor, accion]; }',
    summary: 'Funciones JavaScript cuyo nombre empieza por "use" y que encapsulan lógica con otros hooks.',
    theory:
      'Cada componente que llama a un Custom Hook obtiene su propio estado aislado. En esta misma web usamos useTheme, useLocalStorage, useDebounce y useKeyboardShortcut.',
    code: `export function useDebounce(value, delay = 250) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}`,
  },
];
