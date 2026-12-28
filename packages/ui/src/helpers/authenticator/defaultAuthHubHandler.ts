import { AmplifyErrorCode } from '@aws-amplify/core/internals/utils';
import { Hub } from 'aws-amplify/utils';

import { isFunction } from '../../utils';

import type { AuthInterpreter, AuthMachineHubHandler } from './types';

/**
 * Handles Amplify JS Auth hub events, by forwarding hub events as appropriate
 * xstate events.
 */
export const defaultAuthHubHandler: AuthMachineHubHandler = (
  { payload },
  service,
  options
) => {
  const { data, event } = payload;
  const { send } = service;
  const { onSignIn, onSignOut } = options ?? {};

  switch (event) {
    case 'signedIn': {
      if (isFunction(onSignIn)) {
        onSignIn(payload);
      }
      break;
    }
    case 'signInWithRedirect': {
      send('SIGN_IN_WITH_REDIRECT');
      break;
    }
    case 'signedOut': {
      if (isFunction(onSignOut)) {
        onSignOut();
      }
      send('SIGN_OUT');
      break;
    }
    case 'tokenRefresh_failure': {
      if (data?.error?.name === AmplifyErrorCode.NetworkError) {
        return;
      }
      send('SIGN_OUT');
      break;
    }
    default: {
      break;
    }
  }
};

/**
 * Listens to external auth Hub events and sends corresponding event to
 * the `service.send` of interest
 *
 * @param service - contains state machine `send` function
 * @param handler - auth event handler
 * @returns function that unsubscribes to the hub evenmt
 */
// Return type spelled out, not inferred: Hub.listen's StopListenerCallback is
// declared at @aws-amplify/core/dist/esm/Hub/types, outside that package's
// exports map, so "bundler" module resolution cannot follow an inferred one.
export const listenToAuthHub = (
  service: AuthInterpreter,
  handler: AuthMachineHubHandler = defaultAuthHubHandler
): (() => void) => {
  const eventHandler: Parameters<typeof Hub.listen>[1] = (data) =>
    handler(data, service);
  return Hub.listen('auth', eventHandler, 'authenticator-hub-handler');
};
