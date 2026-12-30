import { interpret } from 'xstate';
import { setImmediate } from 'timers';

import type { AuthUser } from 'aws-amplify/auth';

import { createAuthenticatorMachine } from '..';

import type { defaultServices } from '../defaultServices';

jest.mock('aws-amplify');

const flushPromises = () => new Promise(setImmediate);

let service;

// `configure` replaces `services` with the values sent on `INIT`, so overrides
// have to be provided on the event as well as the initial context
const mockServices = {
  getCurrentUser: () => Promise.reject(),
  getAmplifyConfig: () =>
    Promise.resolve({}) as ReturnType<
      (typeof defaultServices)['getAmplifyConfig']
    >,
};

describe('authenticator', () => {
  afterEach(() => {
    jest.clearAllMocks();
    jest.clearAllTimers();
    service.stop();
  });

  it('should apply config', async () => {
    service = interpret(
      createAuthenticatorMachine()
        .withContext({
          config: {
            initialState: 'signUp',
            loginMechanisms: ['email'],
            formFields: {
              signIn: {
                username: {
                  label: 'Mock Label',
                },
              },
            },
          },
          services: {
            getCurrentUser: () => Promise.reject(),
            getAmplifyConfig: () =>
              Promise.resolve({}) as ReturnType<
                (typeof defaultServices)['getAmplifyConfig']
              >,
          },
        })
        .withConfig({
          actions: {
            forwardToActor: jest.fn(() => Promise.resolve),
            setActorDoneData: jest.fn(() => Promise.resolve),
            clearUser: jest.fn(() => Promise.resolve),
            clearActorDoneData: jest.fn(() => Promise.resolve),
            setUser: jest.fn(() => Promise.resolve),
            spawnSignInActor: jest.fn(() => Promise.resolve),
            spawnForgotPasswordActor: jest.fn(() => Promise.resolve),
            spawnSignOutActor: jest.fn(() => Promise.resolve),
            stopSignInActor: jest.fn(() => Promise.resolve),
            stopResetPasswordActor: jest.fn(() => Promise.resolve),
            stopSignOutActor: jest.fn(() => Promise.resolve),
            configure: jest.fn(() => Promise.resolve),
            setHasSetup: jest.fn(() => Promise.resolve),
          },
        })
    );

    service.start();

    expect(service.getSnapshot().value).toStrictEqual('idle');
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      setup: 'initConfig',
    });

    service.send({
      type: 'INIT',
      data: {
        aws_cognito_username_attributes: ['email'],
      },
    });
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      signUpActor: 'runActor',
    });
  });

  it('should spawn the signUpActor', async () => {
    service = interpret(
      createAuthenticatorMachine()
        .withContext({
          config: {
            initialState: 'signUp',
          },
          services: {
            getCurrentUser: () => Promise.reject(),
            getAmplifyConfig: () =>
              Promise.resolve({}) as ReturnType<
                (typeof defaultServices)['getAmplifyConfig']
              >,
          },
        })
        .withConfig({
          actions: {
            forwardToActor: jest.fn(() => Promise.resolve),
            setActorDoneData: jest.fn(() => Promise.resolve),
            clearUser: jest.fn(() => Promise.resolve),
            clearActorDoneData: jest.fn(() => Promise.resolve),
            applyAmplifyConfig: jest.fn(() => Promise.resolve),
            setUser: jest.fn(() => Promise.resolve),
            spawnSignInActor: jest.fn(() => Promise.resolve),
            spawnForgotPasswordActor: jest.fn(() => Promise.resolve),
            spawnSignOutActor: jest.fn(() => Promise.resolve),
            stopSignInActor: jest.fn(() => Promise.resolve),
            stopResetPasswordActor: jest.fn(() => Promise.resolve),
            stopSignOutActor: jest.fn(() => Promise.resolve),
            configure: jest.fn(() => Promise.resolve),
            setHasSetup: jest.fn(() => Promise.resolve),
          },
        })
    );

    service.start();

    expect(service.getSnapshot().value).toStrictEqual('idle');
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      setup: 'initConfig',
    });

    service.send({
      type: 'INIT',
    });
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      signUpActor: 'runActor',
    });
  });

  it('should auto sign in', async () => {
    service = interpret(
      createAuthenticatorMachine()
        .withContext({
          config: {
            initialState: 'signUp',
          },
          services: {
            getCurrentUser: () => Promise.reject(),
            getAmplifyConfig: () =>
              Promise.resolve({}) as ReturnType<
                (typeof defaultServices)['getAmplifyConfig']
              >,
          },
        })
        .withConfig({
          actions: {
            forwardToActor: jest.fn(() => Promise.resolve),
            setActorDoneData: jest.fn(() => Promise.resolve),
            clearUser: jest.fn(() => Promise.resolve),
            clearActorDoneData: jest.fn(() => Promise.resolve),
            applyAmplifyConfig: jest.fn(() => Promise.resolve),
            setUser: jest.fn(() => Promise.resolve),
            spawnSignInActor: jest.fn(() => Promise.resolve),
            spawnForgotPasswordActor: jest.fn(() => Promise.resolve),
            spawnSignOutActor: jest.fn(() => Promise.resolve),
            stopSignInActor: jest.fn(() => Promise.resolve),
            stopResetPasswordActor: jest.fn(() => Promise.resolve),
            stopSignOutActor: jest.fn(() => Promise.resolve),
            configure: jest.fn(() => Promise.resolve),
            setHasSetup: jest.fn(() => Promise.resolve),
          },
        })
    );

    service.start();

    expect(service.getSnapshot().value).toStrictEqual('idle');
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      setup: 'initConfig',
    });

    service.send({
      type: 'INIT',
    });
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      signUpActor: 'runActor',
    });
    service.send({
      type: 'done.invoke.signUpActor',
      data: {},
    });
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      signInActor: 'runActor',
    });
  });

  it('should spawn the forgotPasswordActor', async () => {
    service = interpret(
      createAuthenticatorMachine()
        .withContext({
          config: {
            initialState: 'forgotPassword',
          },
          services: {
            getCurrentUser: () => Promise.reject(),
            getAmplifyConfig: () =>
              Promise.resolve({}) as ReturnType<
                (typeof defaultServices)['getAmplifyConfig']
              >,
          },
        })
        .withConfig({
          actions: {
            forwardToActor: jest.fn(() => Promise.resolve),
            setActorDoneData: jest.fn(() => Promise.resolve),
            clearUser: jest.fn(() => Promise.resolve),
            clearActorDoneData: jest.fn(() => Promise.resolve),
            applyAmplifyConfig: jest.fn(() => Promise.resolve),
            setUser: jest.fn(() => Promise.resolve),
            spawnSignInActor: jest.fn(() => Promise.resolve),
            spawnSignOutActor: jest.fn(() => Promise.resolve),
            stopSignInActor: jest.fn(() => Promise.resolve),
            stopForgotPassworddActor: jest.fn(() => Promise.resolve),
            stopSignOutActor: jest.fn(() => Promise.resolve),
            configure: jest.fn(() => Promise.resolve),
            setHasSetup: jest.fn(() => Promise.resolve),
          },
        })
    );

    service.start();

    expect(service.getSnapshot().value).toStrictEqual('idle');
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      setup: 'initConfig',
    });

    service.send({
      type: 'INIT',
    });
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      forgotPasswordActor: 'runActor',
    });
  });

  it('should spawn the signInActor', async () => {
    service = interpret(
      createAuthenticatorMachine()
        .withContext({
          config: {
            initialState: 'signIn',
            loginMechanisms: ['email'],
          },
          services: {
            getCurrentUser: () => Promise.reject(),
            getAmplifyConfig: () =>
              Promise.resolve({}) as ReturnType<
                (typeof defaultServices)['getAmplifyConfig']
              >,
          },
        })
        .withConfig({
          actions: {
            forwardToActor: jest.fn(() => Promise.resolve),
            setActorDoneData: jest.fn(() => Promise.resolve),
            clearUser: jest.fn(() => Promise.resolve),
            clearActorDoneData: jest.fn(() => Promise.resolve),
            applyAmplifyConfig: jest.fn(() => Promise.resolve),
            setUser: jest.fn(() => Promise.resolve),
            spawnForgotPasswordActor: jest.fn(() => Promise.resolve),
            spawnSignOutActor: jest.fn(() => Promise.resolve),
            stopSignInActor: jest.fn(() => Promise.resolve),
            stopResetPasswordActor: jest.fn(() => Promise.resolve),
            stopSignOutActor: jest.fn(() => Promise.resolve),
            configure: jest.fn(() => Promise.resolve),
            setHasSetup: jest.fn(() => Promise.resolve),
          },
        })
    );

    service.start();

    expect(service.getSnapshot().value).toStrictEqual('idle');
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      setup: 'initConfig',
    });

    service.send({
      type: 'INIT',
      data: {
        aws_cognito_username_attributes: ['email'],
        aws_cognito_signup_attributes: ['email'],
      },
    });
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      signInActor: 'runActor',
    });
  });

  // @todo-migration fix
  it.skip('should redirect to signUp', async () => {
    service = interpret(
      createAuthenticatorMachine()
        .withContext({
          config: {
            initialState: 'signIn',
          },
          services: {
            getCurrentUser: () => Promise.reject(),
            getAmplifyConfig: () =>
              Promise.resolve({}) as ReturnType<
                (typeof defaultServices)['getAmplifyConfig']
              >,
          },
        })
        .withConfig({
          actions: {
            forwardToActor: jest.fn(() => Promise.resolve),
            setActorDoneData: jest.fn(() => Promise.resolve),
            clearUser: jest.fn(() => Promise.resolve),
            clearActorDoneData: jest.fn(() => Promise.resolve),
            applyAmplifyConfig: jest.fn(() => Promise.resolve),
            setUser: jest.fn(() => Promise.resolve),
            spawnSignInActor: jest.fn(() => Promise.resolve),
            spawnForgotPasswordActor: jest.fn(() => Promise.resolve),
            spawnSignOutActor: jest.fn(() => Promise.resolve),
            stopSignInActor: jest.fn(() => Promise.resolve),
            stopResetPasswordActor: jest.fn(() => Promise.resolve),
            stopSignOutActor: jest.fn(() => Promise.resolve),
            configure: jest.fn(() => Promise.resolve),
            setHasSetup: jest.fn(() => Promise.resolve),
          },
        })
    );

    service.start();

    expect(service.getSnapshot().value).toStrictEqual('idle');
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      setup: 'initConfig',
    });

    service.send({
      type: 'INIT',
    });
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      signInActor: 'runActor',
    });
    service.send({
      type: 'done.invoke.signInActor',
      data: {},
    });
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      signUpActor: 'runActor',
    });
  });

  // @todo-migration fix
  it.skip('should redirect to reset password', async () => {
    service = interpret(
      createAuthenticatorMachine()
        .withContext({
          config: {
            initialState: 'signIn',
          },
          services: {
            getCurrentUser: () => Promise.reject(),
            getAmplifyConfig: () =>
              Promise.resolve({}) as ReturnType<
                (typeof defaultServices)['getAmplifyConfig']
              >,
          },
        })
        .withConfig({
          actions: {
            forwardToActor: jest.fn(() => Promise.resolve),
            setActorDoneData: jest.fn(() => Promise.resolve),
            clearUser: jest.fn(() => Promise.resolve),
            clearActorDoneData: jest.fn(() => Promise.resolve),
            applyAmplifyConfig: jest.fn(() => Promise.resolve),
            setUser: jest.fn(() => Promise.resolve),
            spawnSignInActor: jest.fn(() => Promise.resolve),
            spawnForgotPasswordActor: jest.fn(() => Promise.resolve),
            spawnSignOutActor: jest.fn(() => Promise.resolve),
            stopSignInActor: jest.fn(() => Promise.resolve),
            stopResetPasswordActor: jest.fn(() => Promise.resolve),
            stopSignOutActor: jest.fn(() => Promise.resolve),
            configure: jest.fn(() => Promise.resolve),
            setHasSetup: jest.fn(() => Promise.resolve),
          },
        })
    );

    service.start();

    expect(service.getSnapshot().value).toStrictEqual('idle');
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      setup: 'initConfig',
    });

    service.send({
      type: 'INIT',
    });
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      signInActor: 'runActor',
    });
    service.send({
      type: 'done.invoke.signInActor',
      data: {
        intent: 'confirmPasswordReset',
      },
    });
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      forgotPasswordActor: 'runActor',
    });
  });

  it('should refresh token', async () => {
    service = interpret(
      createAuthenticatorMachine()
        .withConfig({
          actions: {
            setUser: jest.fn(() => Promise.resolve),
          },
          services: {
            handleGetCurrentUser: jest.fn(async () => Promise.resolve),
            getAmplifyConfig: () =>
              Promise.resolve({}) as ReturnType<
                (typeof defaultServices)['getAmplifyConfig']
              >,
          },
          guards: {
            hasUser: () => true,
          },
        })
        .withConfig({
          actions: {
            forwardToActor: jest.fn(() => Promise.resolve),
            setActorDoneData: jest.fn(() => Promise.resolve),
            clearUser: jest.fn(() => Promise.resolve),
            clearActorDoneData: jest.fn(() => Promise.resolve),
            applyAmplifyConfig: jest.fn(() => Promise.resolve),
            setUser: jest.fn(() => Promise.resolve),
            spawnForgotPasswordActor: jest.fn(() => Promise.resolve),
            spawnSignOutActor: jest.fn(() => Promise.resolve),
            stopSignInActor: jest.fn(() => Promise.resolve),
            stopResetPasswordActor: jest.fn(() => Promise.resolve),
            stopSignOutActor: jest.fn(() => Promise.resolve),
            configure: jest.fn(() => Promise.resolve),
            setHasSetup: jest.fn(() => Promise.resolve),
          },
        })
    );

    service.start();

    expect(service.getSnapshot().value).toStrictEqual('idle');

    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      setup: 'initConfig',
    });

    service.send({
      type: 'INIT',
    });
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      authenticated: 'idle',
    });

    service.send({
      type: 'REFRESH_TOKEN',
    });
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      authenticated: 'idle',
    });
  });

  it('should spawn the signOutActor and return to getConfig after setup', async () => {
    service = interpret(
      createAuthenticatorMachine()
        .withContext({
          config: {},
          services: {
            getAmplifyConfig: () =>
              Promise.resolve({}) as ReturnType<
                (typeof defaultServices)['getAmplifyConfig']
              >,
          },
        })
        .withConfig({
          actions: {
            clearUser: jest.fn(() => Promise.resolve),
            clearActorDoneData: jest.fn(() => Promise.resolve),
            applyAmplifyConfig: jest.fn(() => Promise.resolve),
            setUser: jest.fn(() => Promise.resolve),
            spawnSignOutActor: jest.fn(() => Promise.resolve),
            stopSignOutActor: jest.fn(() => Promise.resolve),
            configure: jest.fn(() => Promise.resolve),
          },
          services: {
            handleGetCurrentUser: jest.fn(async () => Promise.resolve),
          },
          guards: { hasUser: () => true },
        })
    );

    service.start();

    expect(service.getSnapshot().value).toStrictEqual('idle');

    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({ setup: 'initConfig' });

    service.send({ type: 'INIT' });
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      authenticated: 'idle',
    });

    service.send({ type: 'SIGN_OUT' });
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({ signOut: 'runActor' });

    // `setHasSetup` is not mocked, so `INIT` has already been handled and there
    // is no need to wait for the UI to send it a second time
    service.send({ type: 'done.invoke.signOutActor' });
    expect(service.getSnapshot().value).toStrictEqual({ setup: 'getConfig' });
  });

  it('should accept INIT after signing out before the UI has initialized the machine', async () => {
    service = interpret(
      createAuthenticatorMachine()
        .withContext({ config: {}, services: mockServices })
        .withConfig({
          actions: {
            clearUser: jest.fn(() => Promise.resolve),
            clearActorDoneData: jest.fn(() => Promise.resolve),
            setUser: jest.fn(() => Promise.resolve),
            spawnSignUpActor: jest.fn(() => Promise.resolve),
            spawnSignInActor: jest.fn(() => Promise.resolve),
            spawnSignOutActor: jest.fn(() => Promise.resolve),
            stopSignOutActor: jest.fn(() => Promise.resolve),
          },
        })
    );

    service.start();

    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({ setup: 'initConfig' });

    // external `signOut` calls are forwarded to the machine as `SIGN_OUT` by the
    // Hub listener, which can happen before the UI has sent `INIT`
    service.send({ type: 'SIGN_OUT' });
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({ signOut: 'runActor' });

    // headless usage relies on reaching `signIn` without the UI sending `INIT`
    service.send({ type: 'done.invoke.signOutActor' });
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      signInActor: 'runActor',
    });
    expect(service.getSnapshot().context.hasInitialized).toBeUndefined();

    // a UI rendered after the sign out can still apply its `config`
    service.send({
      type: 'INIT',
      data: { initialState: 'signUp', services: mockServices },
    });
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      signUpActor: 'runActor',
    });
    expect(service.getSnapshot().context.config.initialState).toBe('signUp');
  });

  it('should ignore INIT once the UI has initialized the machine', async () => {
    service = interpret(
      createAuthenticatorMachine()
        .withContext({ config: {}, services: mockServices })
        .withConfig({
          actions: {
            clearActorDoneData: jest.fn(() => Promise.resolve),
            setUser: jest.fn(() => Promise.resolve),
            spawnSignUpActor: jest.fn(() => Promise.resolve),
            spawnSignInActor: jest.fn(() => Promise.resolve),
          },
        })
    );

    service.start();

    await flushPromises();
    service.send({ type: 'INIT', data: { services: mockServices } });
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      signInActor: 'runActor',
    });

    service.send({
      type: 'INIT',
      data: { initialState: 'signUp', services: mockServices },
    });
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      signInActor: 'runActor',
    });
  });

  it('should handle SIGN_OUT while resolving the current user in idle', async () => {
    let resolveUser!: (user: AuthUser) => void;
    service = interpret(
      createAuthenticatorMachine()
        .withContext({
          config: {},
          services: {
            getCurrentUser: () =>
              new Promise<AuthUser>((resolve) => {
                resolveUser = resolve;
              }),
            getAmplifyConfig: () =>
              Promise.resolve({}) as ReturnType<
                (typeof defaultServices)['getAmplifyConfig']
              >,
          },
        })
        .withConfig({
          actions: {
            clearActorDoneData: jest.fn(() => Promise.resolve),
            spawnSignInActor: jest.fn(() => Promise.resolve),
            spawnSignOutActor: jest.fn(() => Promise.resolve),
          },
        })
    );

    service.start();
    expect(service.getSnapshot().value).toStrictEqual('idle');

    // a sign out during `idle` is forwarded to the machine as `SIGN_OUT` by the
    // Hub listener while `handleGetCurrentUser` is still in flight
    service.send({ type: 'SIGN_OUT' });
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({ signOut: 'runActor' });

    // exiting `idle` cancels the invoke, the stale user is not applied
    resolveUser({ username: 'stale-user', userId: 'stale-user-id' });
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({ signOut: 'runActor' });

    service.send({ type: 'done.invoke.signOutActor' });
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      signInActor: 'runActor',
    });
    expect(service.getSnapshot().context.user).toBeUndefined();
  });

  it('should handle SIGN_OUT in the getCurrentUser state', async () => {
    let calls = 0;
    service = interpret(
      createAuthenticatorMachine()
        .withContext({
          config: {},
          services: {
            getCurrentUser: () => {
              calls += 1;
              // reject in `idle`, then hang in `getCurrentUser`
              return calls === 1
                ? Promise.reject()
                : new Promise<AuthUser>(() => {});
            },
            getAmplifyConfig: () =>
              Promise.resolve({}) as ReturnType<
                (typeof defaultServices)['getAmplifyConfig']
              >,
          },
        })
        .withConfig({
          actions: {
            clearActorDoneData: jest.fn(() => Promise.resolve),
            spawnSignInActor: jest.fn(() => Promise.resolve),
            spawnSignOutActor: jest.fn(() => Promise.resolve),
          },
        })
    );

    service.start();
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({ setup: 'initConfig' });

    service.send({ type: 'SIGN_IN_WITH_REDIRECT' });
    expect(service.getSnapshot().value).toStrictEqual('getCurrentUser');

    service.send({ type: 'SIGN_OUT' });
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({ signOut: 'runActor' });

    service.send({ type: 'done.invoke.signOutActor' });
    await flushPromises();
    expect(service.getSnapshot().value).toStrictEqual({
      signInActor: 'runActor',
    });
  });
});
