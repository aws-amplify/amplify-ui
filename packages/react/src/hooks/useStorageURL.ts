import * as React from 'react';

import * as Storage from 'aws-amplify/storage';

import { isFunction } from '@aws-amplify/ui';
import { useHasValueUpdated } from '@aws-amplify/ui-react-core';

interface UseStorageURLParams {
  key: string;
  options?: Storage.GetUrlInput['options'];
  fallbackURL?: string;
  onStorageGetError?: (error: Error) => void;
}

export const useStorageURL = ({
  key,
  options,
  fallbackURL,
  onStorageGetError,
}: UseStorageURLParams): string | undefined => {
  const [url, setURL] = React.useState<string>();
  const hasKeyUpdated = useHasValueUpdated(key);

  // Identifies the latest `getUrl` request. A request whose id no longer
  // matches is stale and its result is ignored. This is tracked in a ref rather
  // than through the request effect's cleanup because that effect also re-runs
  // when `options` or the callbacks change without starting a new request, and
  // such a re-run must not discard the result of the request still in flight.
  const requestIdRef = React.useRef(0);

  // invalidate any in-flight request on unmount
  React.useEffect(
    () => () => {
      requestIdRef.current += 1;
    },
    []
  );

  React.useEffect(() => {
    if (!hasKeyUpdated) {
      return;
    }

    requestIdRef.current += 1;
    const requestId = requestIdRef.current;
    const isStale = () => requestId !== requestIdRef.current;

    const input: Storage.GetUrlInput = { key, options };

    Storage.getUrl(input)
      .then(({ url }) => {
        if (isStale()) {
          return;
        }

        setURL(url.toString());
      })
      .catch((error: Error) => {
        if (isStale()) {
          return;
        }

        if (isFunction(onStorageGetError)) {
          onStorageGetError(error);
        }
        if (fallbackURL) {
          setURL(fallbackURL);
        }
      });
  }, [key, options, fallbackURL, onStorageGetError, hasKeyUpdated]);

  return url;
};
