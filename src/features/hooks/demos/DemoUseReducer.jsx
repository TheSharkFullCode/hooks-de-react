import { useReducer } from 'react';
import c from '../../../components/ui/Controles.module.css';

const INICIAL = { count: 0, historial: [] };

// Función pura: (estado, acción) → nuevo estado. Toda la lógica en un sitio.
function reducer(state, action) {
  switch (action.type) {
    case 'sumar':
      return { count: state.count + action.paso, historial: [`+${action.paso}`, ...state.historial].slice(0, 6) };
    case 'restar':
      return { count: state.count - action.paso, historial: [`-${action.paso}`, ...state.historial].slice(0, 6) };
    case 'reset':
      return INICIAL;
    default:
      return state;
  }
}

export function DemoUseReducer() {
  const [state, dispatch] = useReducer(reducer, INICIAL);

  return (
    <div className={c.stack}>
      <div className={c.row}>
        <span className={c.valorGrande}>{state.count}</span>
        <button type="button" className={c.btn} onClick={() => dispatch({ type: 'sumar', paso: 1 })}>+1</button>
        <button type="button" className={c.btn} onClick={() => dispatch({ type: 'sumar', paso: 5 })}>+5</button>
        <button type="button" className={c.btnSecondary} onClick={() => dispatch({ type: 'restar', paso: 1 })}>-1</button>
        <button type="button" className={c.btnSecondary} onClick={() => dispatch({ type: 'reset' })}>Reset</button>
      </div>
      <p className={c.salida}>Últimas acciones: {state.historial.join('  ') || '—'}</p>
    </div>
  );
}
