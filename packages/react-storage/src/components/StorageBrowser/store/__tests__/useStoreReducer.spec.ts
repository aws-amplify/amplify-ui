import { act, renderHook } from '@testing-library/react';
import { useControlledReducer } from '@aws-amplify/ui-react-core';

import { DEFAULT_STATE } from '../constants';
import {
  StorageBrowserEventValue,
  StoreActionType,
  StoreState,
} from '../types';
import { getState, getInitialState } from '../utils';

import storeReducer from '../storeReducer';
import useStoreReducer from '../useStoreReducer';
import { LocationData } from '../../actions';

jest.mock('@aws-amplify/ui-react-core');
jest.mock('../utils');
jest.mock('../validateStoreProps');

const mockGetState = jest.mocked(getState);
const mockGetInitialState = jest.mocked(getInitialState);
const mockUseControlledReducer = jest.mocked(useControlledReducer);

const mockActualImplementations = () => {
  const { useControlledReducer: actualUseControlledReducer } =
    jest.requireActual<typeof import('@aws-amplify/ui-react-core')>(
      '@aws-amplify/ui-react-core'
    );
  const { getState: actualGetState, getInitialState: actualGetInitial } =
    jest.requireActual<typeof import('../utils')>('../utils');

  mockUseControlledReducer.mockImplementation(actualUseControlledReducer);
  mockGetState.mockImplementation(actualGetState);
  mockGetInitialState.mockImplementation(actualGetInitial);
};

describe('useStoreReducer', () => {
  afterEach(() => {
    // reset implementations too, so a test that uses the actual
    // implementations does not leak them into later tests
    jest.resetAllMocks();
  });

  it('provides the expected values to `mockUseControlledReducer` when provided empty props', () => {
    mockGetInitialState.mockReturnValue(DEFAULT_STATE);

    renderHook(() => useStoreReducer({}));

    expect(mockGetState).not.toHaveBeenCalled();

    expect(mockGetInitialState).toHaveBeenCalledTimes(1);
    expect(mockGetInitialState).toHaveBeenCalledWith(undefined, {});

    expect(mockUseControlledReducer).toHaveBeenCalledWith(
      storeReducer,
      DEFAULT_STATE,
      { controlledState: undefined, onStateChange: expect.any(Function) }
    );
  });

  it('provides the expected values to `mockUseControlledReducer` when provided `value` prop', () => {
    mockGetInitialState.mockReturnValue(DEFAULT_STATE);
    mockGetState.mockReturnValue(DEFAULT_STATE);

    renderHook(() => useStoreReducer({ value: null }));

    expect(mockGetState).toHaveBeenCalledTimes(1);
    expect(mockGetState).toHaveBeenCalledWith(null);

    expect(mockGetInitialState).toHaveBeenCalledTimes(1);
    expect(mockGetInitialState).toHaveBeenCalledWith(undefined, {});

    expect(mockUseControlledReducer).toHaveBeenCalledWith(
      storeReducer,
      DEFAULT_STATE,
      { controlledState: DEFAULT_STATE, onStateChange: expect.any(Function) }
    );
  });

  it('provides the expected shape of `value` to `onValueChange` on `state` change', () => {
    mockGetInitialState.mockReturnValue(DEFAULT_STATE);

    let mockState: StoreState;
    mockUseControlledReducer.mockImplementation(
      (_, state: StoreState, options) => {
        const { onStateChange } = options ?? {};

        mockState = state;

        return [
          state,
          (action: StoreActionType) => {
            mockState = storeReducer(mockState, action);

            onStateChange?.(mockState);
          },
        ];
      }
    );

    const onValueChange = jest.fn();

    const { result } = renderHook(() => useStoreReducer({ onValueChange }));

    const dispatch = result.current[1];

    const nextLocation: LocationData = {
      bucket: 'next-bucket',
      id: 'next-id',
      permissions: ['delete'],
      prefix: 'next-prefix',
      type: 'PREFIX',
    };

    // set next location
    act(() => {
      dispatch({ type: 'CHANGE_LOCATION', location: nextLocation });
    });

    const locationChangeEvent: StorageBrowserEventValue = {
      actionType: undefined,
      location: { ...nextLocation, path: '' },
    };

    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenCalledWith(locationChangeEvent);

    const nextActionType = 'some-action';

    // set next action type
    act(() => {
      dispatch({ type: 'CHANGE_ACTION_TYPE', actionType: nextActionType });
    });

    const actionTypeChangeEvent: StorageBrowserEventValue = {
      actionType: nextActionType,
      location: { ...nextLocation, path: '' },
    };

    expect(onValueChange).toHaveBeenCalledTimes(2);
    expect(onValueChange).toHaveBeenCalledWith(actionTypeChangeEvent);

    // reset location type
    act(() => {
      dispatch({ type: 'RESET_LOCATION' });
    });

    const resetLocationChangeEvent: StorageBrowserEventValue = {
      actionType: nextActionType,
      location: undefined,
    };

    expect(onValueChange).toHaveBeenCalledTimes(3);
    expect(onValueChange).toHaveBeenCalledWith(resetLocationChangeEvent);
  });
  it('calls `onValueChange` when navigating to the previous location after `value` is reset from outside', () => {
    mockActualImplementations();

    const location: LocationData = {
      bucket: 'bucket',
      id: 'id',
      permissions: ['get', 'list'],
      prefix: 'public/',
      type: 'PREFIX',
    };
    const rootValue: StorageBrowserEventValue = {
      actionType: undefined,
      location: { ...location, path: '' },
    };

    const onValueChange = jest.fn();

    const { rerender, result } = renderHook(
      (value: StorageBrowserEventValue) =>
        useStoreReducer({ onValueChange, value }),
      { initialProps: rootValue }
    );

    // navigate to `a/`
    act(() => {
      result.current[1]({ type: 'CHANGE_LOCATION', location, path: 'a/' });
    });

    const nextValue: StorageBrowserEventValue = {
      actionType: undefined,
      location: { ...location, path: 'a/' },
    };

    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenLastCalledWith(nextValue);

    // parent accepts the change, then resets `value` to the root from outside
    act(() => {
      rerender(nextValue);
    });
    act(() => {
      rerender(rootValue);
    });

    expect(result.current[0].location.path).toBe('');

    // navigating to `a/` again calls `onValueChange`
    act(() => {
      result.current[1]({ type: 'CHANGE_LOCATION', location, path: 'a/' });
    });

    expect(onValueChange).toHaveBeenCalledTimes(2);
    expect(onValueChange).toHaveBeenLastCalledWith(nextValue);
  });
  it('calls `onValueChange` once with the final value for consecutive actions in controlled mode', () => {
    mockActualImplementations();

    const location: LocationData = {
      bucket: 'bucket',
      id: 'id',
      permissions: ['get', 'list'],
      prefix: 'public/',
      type: 'PREFIX',
    };
    const value: StorageBrowserEventValue = {
      actionType: 'copy',
      location: { ...location, path: 'a/' },
    };

    const onValueChange = jest.fn();

    const { result } = renderHook(() =>
      useStoreReducer({ onValueChange, value })
    );

    // same sequence as `onNavigateHome` with an action selected
    act(() => {
      const dispatch = result.current[1];
      dispatch({ type: 'RESET_LOCATION' });
      dispatch({ type: 'RESET_ACTION_TYPE' });
    });

    // no intermediate value with the location reset and `actionType` still set
    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenCalledWith({
      actionType: undefined,
      location: undefined,
    });
  });
});
