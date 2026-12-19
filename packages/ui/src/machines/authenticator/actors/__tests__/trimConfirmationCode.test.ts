import * as AuthModule from 'aws-amplify/auth';

import { forgotPasswordActor } from '../forgotPassword';
import { signInActor } from '../signIn';
import { signUpActor } from '../signUp';
import { verifyUserAttributesActor } from '../verifyUserAttributes';
import { trimConfirmationCode } from '../utils';

jest.mock('aws-amplify');

describe('trimConfirmationCode', () => {
  it('trims strings and leaves other values untouched', () => {
    expect(trimConfirmationCode(' 123456\n')).toBe('123456');
    expect(trimConfirmationCode(undefined)).toBeUndefined();
  });
});

describe('confirmation code trimming in actor services', () => {
  it('trims the code in confirmSignIn only for confirmation_code', () => {
    const handleConfirmSignIn = jest.fn();
    const actor = signInActor({
      services: { handleConfirmSignIn },
    } as any);
    const { confirmSignIn } = actor.options.services as any;

    confirmSignIn({
      formValues: { confirmation_code: ' 123456 ' },
      step: 'CONFIRM_SIGN_IN_WITH_SMS_CODE',
    });
    expect(handleConfirmSignIn).toHaveBeenLastCalledWith({
      challengeResponse: '123456',
    });

    confirmSignIn({
      formValues: { mfa_type: ' EMAIL ' },
      step: 'CONTINUE_SIGN_IN_WITH_MFA_SELECTION',
    });
    expect(handleConfirmSignIn).toHaveBeenLastCalledWith({
      challengeResponse: ' EMAIL ',
    });
  });

  it('trims the code in confirmSignUp', () => {
    const handleConfirmSignUp = jest.fn();
    const actor = signUpActor({ services: { handleConfirmSignUp } } as any);
    (actor.options.services as any).confirmSignUp({
      username: 'test',
      formValues: { confirmation_code: ' 123456 ' },
    });
    expect(handleConfirmSignUp).toHaveBeenCalledWith({
      username: 'test',
      confirmationCode: '123456',
    });
  });

  it('trims the code in handleConfirmResetPassword', () => {
    const handleForgotPasswordSubmit = jest.fn();
    const actor = forgotPasswordActor({
      services: { handleForgotPasswordSubmit },
    } as any);
    (actor.options.services as any).handleConfirmResetPassword({
      username: 'test',
      formValues: { confirmation_code: ' 123456 ', password: ' pw ' },
    });
    expect(handleForgotPasswordSubmit).toHaveBeenCalledWith({
      username: 'test',
      confirmationCode: '123456',
      newPassword: ' pw ',
    });
  });

  it('trims the code in confirmVerifyUserAttribute', async () => {
    const spy = jest
      .spyOn(AuthModule, 'confirmUserAttribute')
      .mockResolvedValue(undefined);
    await (
      verifyUserAttributesActor().options.services as any
    ).confirmVerifyUserAttribute({
      formValues: { confirmation_code: ' 123456 ' },
      selectedUserAttribute: 'email',
    });
    expect(spy).toHaveBeenCalledWith({
      confirmationCode: '123456',
      userAttributeKey: 'email',
    });
  });
});
