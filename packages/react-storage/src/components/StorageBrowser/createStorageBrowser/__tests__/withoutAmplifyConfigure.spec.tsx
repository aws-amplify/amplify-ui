import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';

import type { ListLocationsOutput, LocationData } from '../../actions';

import createStorageBrowser from '../createStorageBrowser';

// Uses the real `@aws-amplify/storage` functions and never calls
// `Amplify.configure()`. Only the network is stubbed. `list` checks that the
// response echoes its request, so `MaxKeys` matches the requested page size.

const location: LocationData = {
  bucket: 'test-bucket',
  id: 'test-id',
  permissions: ['get', 'list'],
  prefix: 'shared/',
  type: 'PREFIX',
};

const listObjectsResponse = `<?xml version="1.0" encoding="UTF-8"?>
<ListBucketResult xmlns="http://s3.amazonaws.com/doc/2006-03-01/">
  <Name>test-bucket</Name>
  <Prefix>shared/</Prefix>
  <KeyCount>1</KeyCount>
  <MaxKeys>101</MaxKeys>
  <Delimiter>/</Delimiter>
  <EncodingType>url</EncodingType>
  <IsTruncated>false</IsTruncated>
  <Contents>
    <Key>shared/file.txt</Key>
    <LastModified>2026-01-01T00:00:00.000Z</LastModified>
    <ETag>&quot;etag&quot;</ETag>
    <Size>4</Size>
    <StorageClass>STANDARD</StorageClass>
  </Contents>
</ListBucketResult>`;

const config = {
  accountId: '012345678901',
  getLocationCredentials: jest.fn(() =>
    Promise.resolve({
      credentials: {
        accessKeyId: 'accessKeyId',
        secretAccessKey: 'secretAccessKey',
        sessionToken: 'sessionToken',
        expiration: new Date(Date.now() + 60 * 60 * 1000),
      },
    })
  ),
  listLocations: jest.fn(
    (): Promise<ListLocationsOutput> =>
      Promise.resolve({ items: [location], nextToken: undefined })
  ),
  region: 'us-east-1',
  registerAuthListener: jest.fn(),
};

// jsdom has no `Response`, so return the fields the Amplify fetch handler reads
const fetchMock = jest.fn((_url: string, _init?: RequestInit) =>
  Promise.resolve({
    status: 200,
    headers: new Map([['content-type', 'application/xml']]),
    text: () => Promise.resolve(listObjectsResponse),
  })
);

describe('StorageBrowser without `Amplify.configure()`', () => {
  const originalFetch = globalThis.fetch;

  beforeAll(() => {
    // jsdom's `crypto` lacks `randomUUID`; keep the rest, signing needs it
    let id = 0;
    Object.defineProperty(globalThis.crypto, 'randomUUID', {
      configurable: true,
      value: () => `uuid-${++id}`,
    });
    globalThis.fetch = fetchMock as unknown as typeof fetch;
  });

  afterAll(() => {
    globalThis.fetch = originalFetch;
  });

  it('opens a location and lists its items', async () => {
    const { StorageBrowser } = createStorageBrowser({ config });

    render(<StorageBrowser />);

    const locationButton = await screen.findByRole('button', {
      name: /shared\//,
    });

    act(() => {
      fireEvent.click(locationButton);
    });

    expect(await screen.findByText('file.txt')).toBeInTheDocument();
    expect(screen.queryByText(/No AmplifyContext/)).not.toBeInTheDocument();

    const [url] = fetchMock.mock.calls[0];
    expect(String(url)).toContain('test-bucket');
  });
});
