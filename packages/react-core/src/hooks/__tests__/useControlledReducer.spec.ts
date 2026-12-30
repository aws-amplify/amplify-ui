import { act, renderHook } from '@testing-library/react';
import useControlledReducer from '../useControlledReducer';

type State = { value: string };
type Action = { type: 'update'; value: string } | { type: 'clear' };

const initialState: State = { value: '' };
const reducer = (_: State, action: Action): State => {
  switch (action.type) {
    case 'clear': {
      return initialState;
    }
    case 'update': {
      const { value } = action;
      return { value };
    }
  }
};

// returns the current `state` when `action` results in no change
const noopReducer = (state: State, action: Action): State =>
  action.type === 'update' && action.value === state.value
    ? state
    : reducer(state, action);

const onStateChange = jest.fn();

describe('useControlledReducer', () => {
  afterEach(() => {
    onStateChange.mockClear();
  });

  it('behaves as expected in uncontrolled mode', () => {
    const { result } = renderHook(() =>
      useControlledReducer(reducer, initialState)
    );

    const [state, dispatch] = result.current;

    expect(state).toBe(initialState);

    const updatedValue = { value: 'Hi!' };

    act(() => {
      dispatch({ ...updatedValue, type: 'update' });
    });

    const [updatedState] = result.current;

    expect(updatedState).toStrictEqual(updatedValue);

    act(() => {
      dispatch({ type: 'clear' });
    });

    const [clearedState] = result.current;

    expect(clearedState).toStrictEqual(initialState);
  });

  it('behaves as expected in controlled mode', () => {
    const initialControlledState = { value: 'controlled!' };

    const { rerender, result } = renderHook(
      (controlledState: State = initialControlledState) =>
        useControlledReducer(reducer, initialState, { controlledState })
    );

    const [state] = result.current;

    // provided value of `controlledState` overrides `initialState`
    expect(state).toBe(initialControlledState);

    const nextControlledState = { value: 'Hi!' };

    act(() => {
      rerender(nextControlledState);
    });

    const [nextState] = result.current;
    expect(nextState).toBe(nextControlledState);
  });

  it('calls `onStateChange` on state change', () => {
    const { result } = renderHook(() =>
      useControlledReducer(reducer, initialState, { onStateChange })
    );

    const dispatch = result.current[1];

    // `onStateChange` should not be called on initial render`
    expect(onStateChange).not.toHaveBeenCalled();

    const updatedValue = { value: 'Hi!' };

    act(() => {
      dispatch({ ...updatedValue, type: 'update' });
    });

    expect(onStateChange).toHaveBeenCalledTimes(1);
    expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining(updatedValue)
    );

    act(() => {
      dispatch({ type: 'clear' });
    });

    expect(onStateChange).toHaveBeenCalledTimes(2);
    expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining(initialState)
    );
  });

  it('only calls `onStateChange` on state change', () => {
    const { rerender, result } = renderHook(
      (nextOnStateChange: () => void = onStateChange) =>
        useControlledReducer(reducer, initialState, {
          onStateChange: nextOnStateChange,
        })
    );

    const dispatch = result.current[1];

    // `onStateChange` should not be called on initial render`
    expect(onStateChange).not.toHaveBeenCalled();

    const updatedValue = { value: 'Hi!' };

    act(() => {
      dispatch({ ...updatedValue, type: 'update' });
    });

    expect(onStateChange).toHaveBeenCalledTimes(1);
    expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining(updatedValue)
    );

    const nextOnStateChange = jest.fn();

    act(() => {
      rerender(nextOnStateChange);
    });

    // validate calls to `onStateChange` have not incremented
    expect(onStateChange).toHaveBeenCalledTimes(1);
    expect(nextOnStateChange).not.toHaveBeenCalled();

    const anotherUpdatedValue = { value: 'Bye!' };

    act(() => {
      dispatch({ ...anotherUpdatedValue, type: 'update' });
    });

    expect(nextOnStateChange).toHaveBeenCalledTimes(1);
    expect(nextOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining(anotherUpdatedValue)
    );
  });
  it('applies actions to the current `controlledState` after an external update', () => {
    const rootState: State = { value: '' };

    const { rerender, result } = renderHook(
      (controlledState: State = rootState) =>
        useControlledReducer(noopReducer, initialState, {
          controlledState,
          onStateChange,
        })
    );

    // `onStateChange` should not be called on initial render
    expect(onStateChange).not.toHaveBeenCalled();

    act(() => {
      result.current[1]({ type: 'update', value: 'a' });
    });

    expect(onStateChange).toHaveBeenCalledTimes(1);
    expect(onStateChange).toHaveBeenLastCalledWith({ value: 'a' });

    // parent accepts the change
    act(() => {
      rerender({ value: 'a' });
    });

    expect(result.current[0]).toStrictEqual({ value: 'a' });

    // parent resets the state from outside
    act(() => {
      rerender(rootState);
    });

    expect(result.current[0]).toBe(rootState);
    expect(onStateChange).toHaveBeenCalledTimes(1);

    // dispatching the previous value again is applied to `rootState`
    act(() => {
      result.current[1]({ type: 'update', value: 'a' });
    });

    expect(onStateChange).toHaveBeenCalledTimes(2);
    expect(onStateChange).toHaveBeenLastCalledWith({ value: 'a' });
  });

  it('does not call `onStateChange` when an action returns the current `controlledState`', () => {
    const controlledState: State = { value: 'a' };

    const { rerender, result } = renderHook(
      (nextControlledState: State = initialState) =>
        useControlledReducer(noopReducer, initialState, {
          controlledState: nextControlledState,
          onStateChange,
        })
    );

    // parent updates the state from outside
    act(() => {
      rerender(controlledState);
    });

    act(() => {
      result.current[1]({ type: 'update', value: 'a' });
    });

    expect(onStateChange).not.toHaveBeenCalled();
    expect(result.current[0]).toBe(controlledState);
  });

  it('applies consecutive actions in controlled mode on top of each other', () => {
    type PairState = { a?: string; b?: string };
    type PairAction = { type: 'a' | 'b'; value: string };
    const pairReducer = (state: PairState, action: PairAction): PairState => ({
      ...state,
      [action.type]: action.value,
    });

    const controlledState: PairState = {};

    const { result } = renderHook(() =>
      useControlledReducer(pairReducer, {}, { controlledState, onStateChange })
    );

    act(() => {
      const dispatch = result.current[1];
      dispatch({ type: 'a', value: '1' });
      dispatch({ type: 'b', value: '2' });
    });

    // one call with the final state, no intermediate `{ a: '1' }` value
    expect(onStateChange).toHaveBeenCalledTimes(1);
    expect(onStateChange).toHaveBeenCalledWith({ a: '1', b: '2' });
  });

  it('calls `onStateChange` after the dispatching handler returns in controlled mode', () => {
    const afterDispatch = jest.fn();

    const { result } = renderHook(() =>
      useControlledReducer(reducer, initialState, {
        controlledState: initialState,
        onStateChange,
      })
    );

    act(() => {
      result.current[1]({ type: 'update', value: 'a' });
      // e.g. an `onExit` callback called after `dispatch` in the same handler
      afterDispatch();
    });

    expect(onStateChange).toHaveBeenCalledTimes(1);
    expect(afterDispatch.mock.invocationCallOrder[0]).toBeLessThan(
      onStateChange.mock.invocationCallOrder[0]
    );
  });

  it('applies actions to `controlledState` when the parent does not accept a change', () => {
    const controlledState: State = { value: '' };

    const { result } = renderHook(() =>
      useControlledReducer(noopReducer, initialState, {
        controlledState,
        onStateChange,
      })
    );

    act(() => {
      result.current[1]({ type: 'update', value: 'a' });
    });

    expect(onStateChange).toHaveBeenCalledTimes(1);
    expect(onStateChange).toHaveBeenLastCalledWith({ value: 'a' });

    // parent ignores the change, `controlledState` stays the same
    expect(result.current[0]).toBe(controlledState);

    // repeating the same action is applied to `controlledState` again
    act(() => {
      result.current[1]({ type: 'update', value: 'a' });
    });

    expect(onStateChange).toHaveBeenCalledTimes(2);
    expect(onStateChange).toHaveBeenLastCalledWith({ value: 'a' });

    // an action that matches `controlledState` is a no-op, it is not applied
    // on top of the change the parent did not accept
    act(() => {
      result.current[1]({ type: 'update', value: '' });
    });

    expect(onStateChange).toHaveBeenCalledTimes(2);
  });

  it('keeps applying actions to the last `controlledState` after `controlledState` becomes `undefined`', () => {
    const controlledState: State = { value: 'a' };

    const { rerender, result } = renderHook(
      (nextControlledState: State | undefined) =>
        useControlledReducer(reducer, initialState, {
          controlledState: nextControlledState,
          onStateChange,
        }),
      { initialProps: controlledState }
    );

    // switching from controlled to uncontrolled is not supported, the last
    // `controlledState` is kept as the returned state and the dispatch base
    act(() => {
      rerender(undefined);
    });

    expect(result.current[0]).toBe(controlledState);

    act(() => {
      result.current[1]({ type: 'update', value: 'b' });
    });

    expect(onStateChange).toHaveBeenCalledTimes(1);
    expect(onStateChange).toHaveBeenCalledWith({ value: 'b' });
    expect(result.current[0]).toBe(controlledState);
  });

  it('keeps a stable `dispatch` reference in controlled mode', () => {
    const { rerender, result } = renderHook(
      (controlledState: State = { value: 'a' }) =>
        useControlledReducer(reducer, initialState, {
          controlledState,
          onStateChange,
        })
    );

    const dispatch = result.current[1];

    act(() => {
      rerender({ value: 'b' });
    });

    expect(result.current[1]).toBe(dispatch);
  });
});
