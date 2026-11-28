// Una demo por hook. La clave es el id del hook en src/data/hooksData.js
import { DemoUseState } from './DemoUseState';
import { DemoUseReducer } from './DemoUseReducer';
import { DemoUseContext } from './DemoUseContext';
import { DemoUseRef } from './DemoUseRef';
import { DemoUseImperativeHandle } from './DemoUseImperativeHandle';
import { DemoUseEffect } from './DemoUseEffect';
import { DemoUseLayoutEffect } from './DemoUseLayoutEffect';
import { DemoUseInsertionEffect } from './DemoUseInsertionEffect';
import { DemoUseMemo } from './DemoUseMemo';
import { DemoUseCallback } from './DemoUseCallback';
import { DemoUseTransition } from './DemoUseTransition';
import { DemoUseDeferredValue } from './DemoUseDeferredValue';
import { DemoUseActionState } from './DemoUseActionState';
import { DemoUseOptimistic } from './DemoUseOptimistic';
import { DemoUseFormStatus } from './DemoUseFormStatus';
import { DemoUse } from './DemoUse';
import { DemoUseId } from './DemoUseId';
import { DemoUseSyncExternalStore } from './DemoUseSyncExternalStore';
import { DemoUseDebugValue } from './DemoUseDebugValue';
import { DemoCustomHooks } from './DemoCustomHooks';

export const DEMOS = {
  useState: DemoUseState,
  useReducer: DemoUseReducer,
  useContext: DemoUseContext,
  useRef: DemoUseRef,
  useImperativeHandle: DemoUseImperativeHandle,
  useEffect: DemoUseEffect,
  useLayoutEffect: DemoUseLayoutEffect,
  useInsertionEffect: DemoUseInsertionEffect,
  useMemo: DemoUseMemo,
  useCallback: DemoUseCallback,
  useTransition: DemoUseTransition,
  useDeferredValue: DemoUseDeferredValue,
  useActionState: DemoUseActionState,
  useOptimistic: DemoUseOptimistic,
  useFormStatus: DemoUseFormStatus,
  use: DemoUse,
  useId: DemoUseId,
  useSyncExternalStore: DemoUseSyncExternalStore,
  useDebugValue: DemoUseDebugValue,
  customHooks: DemoCustomHooks,
};
