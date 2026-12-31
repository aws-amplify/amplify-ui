import type {
  GetPropertiesWithPathInput,
  GetPropertiesWithPathOutput,
} from 'aws-amplify/storage';

import { getProperties } from '../../../storage-internal';

export async function safeGetProperties(
  params: GetPropertiesWithPathInput
): Promise<GetPropertiesWithPathOutput | {}> {
  try {
    return await getProperties(params);
  } catch {
    return {};
  }
}
