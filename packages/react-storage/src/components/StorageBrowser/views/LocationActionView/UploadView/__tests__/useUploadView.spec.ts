import { act, renderHook } from '@testing-library/react';

import type { FileItem, LocationData } from '../../../../actions';
import { useFileItems } from '../../../../fileItems';
import { useStore } from '../../../../store';
import { INITIAL_STATUS_COUNTS, Task } from '../../../../tasks';
import { useAction } from '../../../../useAction';
import { useUploadView } from '../useUploadView';

jest.mock('../../../../fileItems');
jest.mock('../../../../store');
jest.mock('../../../../useAction');
jest.mock('../../../../configuration', () => ({
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
  ...(jest.requireActual('../../../../configuration') as object),
  usePaginationConfig: () => ({ pageSize: 10 }),
}));

const rootLocation: LocationData = {
  id: 'an-id-👍🏼',
  bucket: 'test-bucket',
  permissions: ['write'],
  // a root `prefix` is an empty string
  prefix: '',
  type: 'BUCKET',
};

const testFileOne = new File([], 'test-ooo');
const fileItemOne = {
  id: 'some-uuid',
  file: testFileOne,
  key: testFileOne.name,
};
const testFileTwo = new File([], 'test-oooxxxxooooo');
const fileItemTwo = {
  id: 'some-uuid',
  file: testFileTwo,
  key: testFileTwo.name,
};
const invalidFile = new File([], 'invalid-file');
const invalidFileItem = {
  id: 'invalid-file-uuid',
  file: invalidFile,
  key: invalidFile.name,
};

const taskOne: Task<FileItem> = {
  data: fileItemOne,
  cancel: jest.fn(),
  message: undefined,
  progress: undefined,
  status: 'QUEUED',
};

const taskTwo: Task<FileItem> = {
  data: fileItemTwo,
  cancel: jest.fn(),
  message: undefined,
  progress: undefined,
  status: 'QUEUED',
};

describe('useUploadView', () => {
  const mockFileItemsState = {
    validItems: undefined,
    invalidItems: undefined,
  };

  const mockUserStoreState = {
    actionType: 'upload',
    location: { current: rootLocation, path: '', key: '' },
  };

  const mockUseAction = jest.mocked(useAction);
  const mockUseFileItems = jest.mocked(useFileItems);
  const mockUseStore = jest.mocked(useStore);

  const mockCancel = jest.fn();
  const mockFileItemsDispatch = jest.fn();
  const mockHandleUpload = jest.fn();
  const mockStoreDispatch = jest.fn();

  beforeEach(() => {
    mockUseStore.mockReturnValue([mockUserStoreState, mockStoreDispatch]);
    mockUseFileItems.mockReturnValue([
      mockFileItemsState,
      mockFileItemsDispatch,
    ]);
    mockUseAction.mockReturnValue([
      {
        isProcessing: false,
        isProcessingComplete: false,
        reset: jest.fn(),
        statusCounts: INITIAL_STATUS_COUNTS,
        tasks: [
          { ...taskOne, status: 'PENDING', cancel: mockCancel },
          { ...taskTwo, status: 'PENDING', cancel: mockCancel },
        ],
      },
      mockHandleUpload,
    ]);
  });

  afterEach(jest.clearAllMocks);

  it('should call `fileItemsDispatch` when onDropFiles is invoked', () => {
    const { result } = renderHook(() => useUploadView());

    act(() => {
      result.current.onDropFiles([testFileOne]);
    });

    expect(mockFileItemsDispatch).toHaveBeenCalledTimes(1);
    expect(mockFileItemsDispatch).toHaveBeenCalledWith({
      type: 'ADD_FILES',
      files: [testFileOne],
    });
  });

  it('should show invalid files if exists', () => {
    mockUseFileItems.mockReturnValue([
      { validItems: undefined, invalidItems: [invalidFileItem] },
      mockFileItemsDispatch,
    ]);

    const { result } = renderHook(() => useUploadView());

    expect(result.current.invalidFiles).toEqual([invalidFileItem]);
  });

  it('should call `fileItemsDispatch` when `onSelectFiles` is invoked with different types', () => {
    const { result } = renderHook(() => useUploadView());

    act(() => {
      result.current.onSelectFiles('FILE');
    });

    expect(mockFileItemsDispatch).toHaveBeenCalledTimes(1);
    expect(mockFileItemsDispatch).toHaveBeenCalledWith({
      type: 'SELECT_FILES',
      selectionType: 'FILE',
    });

    act(() => {
      result.current.onSelectFiles('FOLDER');
    });

    expect(mockFileItemsDispatch).toHaveBeenCalledTimes(2);
    expect(mockFileItemsDispatch).toHaveBeenCalledWith({
      type: 'SELECT_FILES',
      selectionType: 'FOLDER',
    });
  });

  it('should call `handleUpload` when `onActionStart` is invoked', () => {
    const { result } = renderHook(() => useUploadView());
    act(() => {
      result.current.onActionStart();
    });
    expect(mockHandleUpload).toHaveBeenCalledTimes(1);
  });

  it('should call cancel on each pending task when onCancel is invoked', () => {
    const { result } = renderHook(() => useUploadView());

    act(() => {
      result.current.onActionCancel();
    });

    expect(mockCancel).toHaveBeenCalledTimes(2);
  });

  it('should call remove on each task, provided onExit and dispatch actions when returned onExit is invoked', () => {
    const tasks: Task<FileItem>[] = [
      { ...taskOne, status: 'FAILED' },
      { ...taskTwo, status: 'COMPLETE' },
    ];

    mockUseAction.mockReturnValue([
      {
        tasks,
        isProcessing: true,
        isProcessingComplete: false,
        reset: jest.fn(),
        statusCounts: {
          ...INITIAL_STATUS_COUNTS,
          COMPLETE: 1,
          FAILED: 1,
          TOTAL: 2,
        },
      },
      mockHandleUpload,
    ]);

    const onExit = jest.fn();

    const { result } = renderHook(() => useUploadView({ onExit }));

    act(() => {
      result.current.onActionExit();
    });

    expect(onExit).toHaveBeenCalledTimes(1);
    expect(onExit).toHaveBeenCalledWith(rootLocation);

    expect(mockFileItemsDispatch.mock.calls).toEqual([
      [{ type: 'RESET_FILE_ITEMS' }],
    ]);

    expect(mockStoreDispatch.mock.calls).toEqual([
      [{ type: 'RESET_ACTION_TYPE' }],
    ]);
  });

  it('reports a next page only while tasks extend past the current page', () => {
    // the mocked page size is 10, so 11 tasks leave one on page 2
    const pageSize = 10;
    const tasks: Task<FileItem>[] = Array.from(
      { length: pageSize + 1 },
      (_, index) => ({
        ...taskOne,
        data: { ...fileItemOne, id: `id-${index}` },
        cancel: mockCancel,
      })
    );
    mockUseAction.mockReturnValue([
      {
        isProcessing: false,
        isProcessingComplete: false,
        reset: jest.fn(),
        statusCounts: INITIAL_STATUS_COUNTS,
        tasks,
      },
      mockHandleUpload,
    ]);

    const { result } = renderHook(() => useUploadView());

    expect(result.current.page).toBe(1);
    expect(result.current.hasNextPage).toBe(true);
    expect(result.current.highestPageVisited).toBe(2);

    act(() => {
      result.current.onPaginate(2);
    });

    expect(result.current.page).toBe(2);
    expect(result.current.tasks).toHaveLength(1);
    expect(result.current.hasNextPage).toBe(false);
  });

  it('should change preventOverwrite state when onToggleOverwrite callback is called', () => {
    const { result } = renderHook(() => useUploadView());

    // initial
    expect(result.current.isOverwritingEnabled).toBe(false);

    act(() => {
      result.current.onToggleOverwrite();
    });

    expect(result.current.isOverwritingEnabled).toBe(true);
  });
});
