// Re-export internal apis & types of `@aws-amplify/storage/internals` in a single file
export type {
  AWSTemporaryCredentials,
  CopyInput,
  CopyOutput,
  CredentialsLocation,
  CredentialsProvider,
  GetUrlInput,
  InstanceScope,
  ListLocations,
  ListLocationsOutput,
  ListOutput,
  ListPaginateInput,
  LocationAccess,
  LocationCredentials,
  LocationCredentialsProvider,
  Permission,
  RemoveInput,
  StorageAccess,
  StorageSubpathStrategy,
  UploadDataInput,
  ListPathsOutput,
} from '@aws-amplify/storage/internals';
// eslint-disable-next-line import/no-extraneous-dependencies
export {
  StorageValidationErrorCode,
  assertValidationError,
  getDataAccess,
  listCallerAccessGrants,
  listPaths,
  validationErrorMap,
} from '@aws-amplify/storage/internals';

import type { AmplifyContext } from '@aws-amplify/core';
// eslint-disable-next-line import/no-extraneous-dependencies
import {
  createAmplifyContext,
  getGlobalContext,
  hasGlobalContext,
} from '@aws-amplify/core';
import type {
  CopyInput,
  GetPropertiesInput,
  GetUrlInput,
  ListPaginateInput,
  RemoveInput,
  UploadDataInput,
} from '@aws-amplify/storage/internals';
// eslint-disable-next-line import/no-extraneous-dependencies
import {
  copy as copyInternal,
  getProperties as getPropertiesInternal,
  getUrl as getUrlInternal,
  list as listInternal,
  remove as removeInternal,
  uploadData as uploadDataInternal,
} from '@aws-amplify/storage/internals';

let emptyContext: AmplifyContext | undefined;

/**
 * Storage APIs throw `NoAmplifyContextError` when called without a context
 * before `Amplify.configure()`. Storage Browser supplies its own credentials,
 * so use the global context when there is one, otherwise an empty one.
 */
const getContext = (): AmplifyContext =>
  hasGlobalContext()
    ? getGlobalContext()
    : (emptyContext ??= createAmplifyContext({}));

export const copy = (input: CopyInput): ReturnType<typeof copyInternal> =>
  copyInternal(getContext(), input);

export const getProperties = (
  input: GetPropertiesInput
): ReturnType<typeof getPropertiesInternal> =>
  getPropertiesInternal(getContext(), input);

export const getUrl = (input: GetUrlInput): ReturnType<typeof getUrlInternal> =>
  getUrlInternal(getContext(), input);

export const list = (
  input: ListPaginateInput
): ReturnType<typeof listInternal> => listInternal(getContext(), input);

export const remove = (input: RemoveInput): ReturnType<typeof removeInternal> =>
  removeInternal(getContext(), input);

export const uploadData = (
  input: UploadDataInput
): ReturnType<typeof uploadDataInternal> =>
  uploadDataInternal(getContext(), input);
