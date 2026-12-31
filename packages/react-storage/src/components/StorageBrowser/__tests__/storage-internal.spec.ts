import type { AmplifyContext } from '@aws-amplify/core';
// eslint-disable-next-line import/no-extraneous-dependencies
import {
  createAmplifyContext,
  getGlobalContext,
  hasGlobalContext,
} from '@aws-amplify/core';
// eslint-disable-next-line import/no-extraneous-dependencies
import * as internals from '@aws-amplify/storage/internals';

import {
  copy,
  getProperties,
  getUrl,
  list,
  remove,
  uploadData,
} from '../storage-internal';

jest.mock('@aws-amplify/core', () => ({
  ...jest.requireActual<object>('@aws-amplify/core'),
  createAmplifyContext: jest.fn(),
  getGlobalContext: jest.fn(),
  hasGlobalContext: jest.fn(),
}));
jest.mock('@aws-amplify/storage/internals', () => ({
  ...jest.requireActual<object>('@aws-amplify/storage/internals'),
  copy: jest.fn(),
  getProperties: jest.fn(),
  getUrl: jest.fn(),
  list: jest.fn(),
  remove: jest.fn(),
  uploadData: jest.fn(),
}));

const globalContext = { name: 'global' } as unknown as AmplifyContext;
const emptyContext = { name: 'empty' } as unknown as AmplifyContext;

const mockHasGlobalContext = jest.mocked(hasGlobalContext);
const mockGetGlobalContext = jest.mocked(getGlobalContext);
const mockCreateAmplifyContext = jest.mocked(createAmplifyContext);

const cases = [
  ['copy', () => copy({ source: { path: 'a' }, destination: { path: 'b' } })],
  ['getProperties', () => getProperties({ path: 'a' })],
  ['getUrl', () => getUrl({ path: 'a' })],
  ['list', () => list({ path: 'a' })],
  ['remove', () => remove({ path: 'a' })],
  ['uploadData', () => uploadData({ path: 'a', data: 'data' })],
] as const;

describe('storage-internal', () => {
  beforeEach(() => {
    mockGetGlobalContext.mockReturnValue(globalContext);
    mockCreateAmplifyContext.mockReturnValue(emptyContext);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it.each(cases)(
    '%s passes the global context when Amplify is configured',
    (name, call) => {
      mockHasGlobalContext.mockReturnValue(true);

      call();

      expect(internals[name]).toHaveBeenCalledWith(
        globalContext,
        expect.anything()
      );
    }
  );

  it.each(cases)(
    '%s passes an empty context when Amplify is not configured',
    (name, call) => {
      mockHasGlobalContext.mockReturnValue(false);

      call();

      expect(mockGetGlobalContext).not.toHaveBeenCalled();
      expect(internals[name]).toHaveBeenCalledWith(
        emptyContext,
        expect.anything()
      );
    }
  );
});
