import { act, renderHook, waitFor } from '@testing-library/react';
import { getUrl, GetUrlInput } from 'aws-amplify/storage';

import { useStorageURL } from '../useStorageURL';

jest.mock('aws-amplify/storage');

const key = 'file.jpg';
const options: GetUrlInput['options'] = { accessLevel: 'guest' };
const url = 'https://amplify.s3.amazonaws.com/path/to/the/file.jpg';
const fallbackURL = 'https://amplify.s3.amazonaws.com/path/to/the/fallback.jpg';
const onStorageGetError = jest.fn();
const useStorageURLParams = {
  key,
  options,
  fallbackURL,
  onStorageGetError,
};

describe('useStorageURL', () => {
  afterEach(jest.clearAllMocks);

  it('should return a Storage URL', async () => {
    (getUrl as jest.Mock).mockResolvedValue({ url });

    const { result } = renderHook(() => useStorageURL(useStorageURLParams));

    // should return undefined at initialization
    expect(result.current).toBeUndefined();

    expect(getUrl).toHaveBeenCalledWith({ key, options });

    // Next update will happen when Storage.get resolves
    await waitFor(() => {
      expect(result.current).toBe(url);
      expect(getUrl).toHaveBeenCalledTimes(1);
    });
  });

  it('should invoke onStorageGetError and return a fallbackURL when Storage.get fails', async () => {
    const customError = new Error('Something wrong happen');

    (getUrl as jest.Mock).mockRejectedValue(customError);

    const { result } = renderHook(() => useStorageURL(useStorageURLParams));

    expect(getUrl).toHaveBeenCalledWith({ key, options });

    // Next update will happen when Storage.get resolves
    await waitFor(() => {
      expect(result.current).toBe(fallbackURL);
      expect(onStorageGetError).toHaveBeenCalledTimes(1);
      expect(onStorageGetError).toHaveBeenCalledWith(customError);
    });
  });

  it('ignores the result of a stale request when the key changes before it settles', async () => {
    const firstRequest = createDeferred<{ url: string }>();
    const secondRequest = createDeferred<{ url: string }>();
    const nextKey = 'next-file.jpg';
    const nextURL = 'https://amplify.s3.amazonaws.com/path/to/next-file.jpg';

    (getUrl as jest.Mock)
      .mockReturnValueOnce(firstRequest.promise)
      .mockReturnValueOnce(secondRequest.promise);

    const { result, rerender } = renderHook(
      (params: typeof useStorageURLParams) => useStorageURL(params),
      { initialProps: useStorageURLParams }
    );

    rerender({ ...useStorageURLParams, key: nextKey });

    expect(getUrl).toHaveBeenCalledTimes(2);
    expect(getUrl).toHaveBeenLastCalledWith({ key: nextKey, options });

    await act(async () => {
      secondRequest.resolve({ url: nextURL });
      await secondRequest.promise;
    });

    expect(result.current).toBe(nextURL);

    // the first request settles last and must not overwrite the newer URL
    await act(async () => {
      firstRequest.resolve({ url });
      await firstRequest.promise;
    });

    expect(result.current).toBe(nextURL);
  });

  it('ignores a request that fails after unmount', async () => {
    const request = createDeferred<{ url: string }>();
    (getUrl as jest.Mock).mockReturnValueOnce(request.promise);

    const { unmount } = renderHook(() => useStorageURL(useStorageURLParams));

    unmount();

    await act(async () => {
      request.reject(new Error('Something wrong happen'));
      await request.promise.catch(() => undefined);
    });

    expect(onStorageGetError).not.toHaveBeenCalled();
  });

  it('keeps the in-flight result when options change without a key change', async () => {
    const request = createDeferred<{ url: string }>();
    (getUrl as jest.Mock).mockReturnValueOnce(request.promise);

    const { result, rerender } = renderHook(
      (params: typeof useStorageURLParams) => useStorageURL(params),
      { initialProps: useStorageURLParams }
    );

    // a new `options` object re-runs the effect but must not start a new
    // request or discard the one in flight
    rerender({ ...useStorageURLParams, options: { accessLevel: 'guest' } });

    await act(async () => {
      request.resolve({ url });
      await request.promise;
    });

    expect(getUrl).toHaveBeenCalledTimes(1);
    expect(result.current).toBe(url);
  });
});

function createDeferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (reason: Error) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}
