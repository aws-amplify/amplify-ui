import React from 'react';
import { isUndefined } from '@aws-amplify/ui';

import useHasValueUpdated from './useHasValueUpdated';

export default function useControlledReducer<
  R extends React.Reducer<any, any>,
  S extends React.ReducerState<R>,
>(
  reducer: R,
  initialState: S,
  options?: {
    controlledState?: S;
    onStateChange?: (state: S) => void;
  }
): [S, React.Dispatch<React.ReducerAction<R>>] {
  const { controlledState, onStateChange } = options ?? {};

  const [uncontrolledState, uncontrolledDispatch] = React.useReducer(
    reducer,
    controlledState ?? initialState
  );

  const controlledStateRef = React.useRef<S | undefined>();
  if (!isUndefined(controlledState)) {
    controlledStateRef.current = controlledState;
  }

  // base state for actions dispatched in controlled mode. Reset to the
  // current `controlledState` on each render and advanced on each dispatch,
  // so that consecutive actions dispatched before the next render are
  // applied on top of each other
  const nextControlledStateRef = React.useRef<S | undefined>();
  nextControlledStateRef.current = controlledStateRef.current;

  const reducerRef = React.useRef(reducer);
  reducerRef.current = reducer;

  const onStateChangeRef = React.useRef(onStateChange);
  onStateChangeRef.current = onStateChange;

  const dispatch = React.useCallback((action: React.ReducerAction<R>) => {
    const prevState = nextControlledStateRef.current;

    if (isUndefined(prevState)) {
      uncontrolledDispatch(action);
      return;
    }

    // in controlled mode, apply `action` to the current controlled state
    // and only call `onStateChange` if the resulting state has changed
    const nextState = reducerRef.current(prevState, action) as S;

    if (nextState !== prevState) {
      nextControlledStateRef.current = nextState;
      onStateChangeRef.current?.(nextState);
    }
  }, []);

  const hasUncontrolledStateChanged = useHasValueUpdated(
    uncontrolledState,
    true
  );
  React.useEffect(() => {
    // only run `onStateChange` if `uncontrolledState` has changed,
    // ignore reference change to `onStateChange`
    if (hasUncontrolledStateChanged) {
      onStateChange?.(uncontrolledState);
    }
  }, [hasUncontrolledStateChanged, onStateChange, uncontrolledState]);

  const state = controlledStateRef.current ?? uncontrolledState;

  return React.useMemo(() => [state, dispatch], [state, dispatch]);
}
