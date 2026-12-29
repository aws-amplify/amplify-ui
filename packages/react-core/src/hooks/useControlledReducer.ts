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

  // state resulting from actions dispatched in controlled mode that has not
  // yet been passed to `onStateChange`. Consecutive actions dispatched before
  // the next render are applied on top of it, so later actions don't
  // overwrite earlier ones
  const pendingStateRef = React.useRef<S | undefined>();
  const [pendingStateVersion, schedulePendingState] = React.useReducer(
    (version: number) => version + 1,
    0
  );

  const reducerRef = React.useRef(reducer);
  reducerRef.current = reducer;

  const onStateChangeRef = React.useRef(onStateChange);
  onStateChangeRef.current = onStateChange;

  const dispatch = React.useCallback((action: React.ReducerAction<R>) => {
    const currentControlledState = controlledStateRef.current;

    if (isUndefined(currentControlledState)) {
      uncontrolledDispatch(action);
      return;
    }

    // in controlled mode, apply `action` to the current controlled state (or
    // to the pending state of an earlier action in the same batch) and only
    // schedule `onStateChange` if the resulting state has changed
    const prevState = pendingStateRef.current ?? currentControlledState;
    const nextState = reducerRef.current(prevState, action) as S;

    if (nextState !== prevState) {
      pendingStateRef.current = nextState;
      schedulePendingState();
    }
  }, []);

  React.useEffect(() => {
    // call `onStateChange` once per render with the final pending state, after
    // the render that the dispatched actions triggered, matching uncontrolled
    // mode. Clearing it means the next action is applied to `controlledState`,
    // so a change the parent did not accept is not carried over
    const pendingState = pendingStateRef.current;
    if (isUndefined(pendingState)) return;

    pendingStateRef.current = undefined;
    onStateChangeRef.current?.(pendingState);
  }, [pendingStateVersion]);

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
