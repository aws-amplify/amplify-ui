import { AuthMachineState } from '../../../../machines/authenticator/types';
import {
  AuthFormFields,
  FormFieldOptions,
  FormFieldsArray,
  LoginMechanism,
} from '../../../../types';

import {
  getCustomFormFields,
  getFormFields,
  getSortedFormFields,
  removeOrderKeys,
} from '../formFields';

import * as Actor from '../../actor';

const fields: FormFieldsArray = [
  [
    'name',
    {
      order: 1,
      isRequired: true,
      placeholder: 'First Name',
      autocomplete: 'given-name',
      labelHidden: true,
    },
  ],
  [
    'family_name',
    {
      order: 2,
      isRequired: true,
      placeholder: 'Last Name',
      labelHidden: true,
    },
  ],
  [
    'username',
    {
      order: 3,
      isRequired: true,
      placeholder: 'Email Address',
      labelHidden: true,
    },
  ],
  [
    'email',
    {
      order: 4,
      isRequired: true,
      placeholder: 'Confirm Email Address',
      labelHidden: true,
    },
  ],
  ['password', { order: 5, isRequired: true, labelHidden: true }],
  ['confirm_password', { order: 6, isRequired: true, labelHidden: true }],
  ['phone_number', { order: 7, dialCode: '+44', labelHidden: true }],
];

const getActorContextSpy = jest.spyOn(Actor, 'getActorContext');

const generateMockState = (
  formFields: AuthFormFields | undefined,
  usernameAlias: LoginMechanism
): AuthMachineState => {
  return {
    context: {
      actorRef: { getSnapshot: () => ({ context: { formFields } }) },
      config: { loginMechanisms: [usernameAlias] },
      availableAuthMethods: ['PASSWORD'],
    },
  } as AuthMachineState;
};

describe('removeOrderKeys', () => {
  it('removes the order keys from the field values', () => {
    const output = removeOrderKeys(fields);

    expect(output[0][1].order).toBeUndefined();
  });
});

describe('getCustomFormField', () => {
  it.each([
    ['signIn', 'current-password'],
    ['signUp', 'new-password'],
    ['confirmResetPassword', 'new-password'],
    ['forceNewPassword', 'new-password'],
  ] as const)(
    'preserves %s password autocomplete when only the placeholder is customized',
    (route, autocomplete) => {
      const state = generateMockState(
        { [route]: { password: { placeholder: 'Your password' } } },
        'username'
      );

      expect(getCustomFormFields(route, state).password).toMatchObject({
        placeholder: 'Your password',
        autocomplete,
      });
    }
  );

  it('preserves an explicit sign-in password autocomplete override', () => {
    const state = generateMockState(
      { signIn: { password: { autocomplete: 'off' } } },
      'username'
    );

    expect(getCustomFormFields('signIn', state).password.autocomplete).toBe(
      'off'
    );
  });

  it('returns empty object if customFormFields is not present', () => {
    const state = generateMockState(undefined, 'email');
    const result = getCustomFormFields('signIn', state);
    expect(getActorContextSpy).toHaveBeenCalledWith(state);
    expect(result).toStrictEqual({});
  });

  it('returns empty object if customFormFields is empty', () => {
    const state = generateMockState({}, 'email');

    const result = getCustomFormFields('signIn', state);
    expect(result).toStrictEqual({});
  });

  it('applies defaults to signin username when loginMechanism is set to email', () => {
    const formFields: AuthFormFields = {
      signIn: {
        username: {
          label: 'Mock Email Label',
        },
      },
    };
    const state = generateMockState(formFields, 'email');

    const {
      username: { label, placeholder, type, autocomplete, isRequired },
    } = getCustomFormFields('signIn', state);
    expect(getActorContextSpy).toHaveBeenCalledWith(state);
    // overriden value should be present
    expect(label).toMatch('Mock Email Label');

    // default values should be applied
    expect(placeholder).toMatch('Enter your Email'); // This should say "email", not "username"
    expect(type).toMatch('email');
    expect(autocomplete).toMatch('username');
    expect(isRequired).toBe(true);
  });

  it('applies defaults to signin username when loginMechanism is set to phone', () => {
    const formFields: AuthFormFields = {
      signIn: {
        username: {
          label: 'Mock Phone Label',
        },
      },
    };
    const state = generateMockState(formFields, 'phone_number');

    const {
      username: { label, placeholder, type, autocomplete, isRequired },
    } = getCustomFormFields('signIn', state);

    // overriden value should be present
    expect(label).toMatch('Mock Phone Label');

    // default values should be applied
    expect(placeholder).toMatch('Enter your Phone Number'); // This should say "email", not "username"
    expect(type).toMatch('tel');
    expect(autocomplete).toMatch('username');
    expect(isRequired).toBe(true);
  });

  it('applies defaults to fields with known auth attributes', () => {
    const formFields = {
      signUp: {
        username: { placeholder: 'Mock Username Placeholder' },
        email: { placeholder: 'Mock Email Placeholder' },
        password: { placeholder: 'Mock Password Placeholder' },
      },
    };

    const state = generateMockState(formFields, 'username');

    const { username, email, password } = getCustomFormFields('signUp', state);

    expect(username.label).toMatch('Username');
    expect(username.placeholder).toMatch('Mock Username Placeholder');
    expect(email.label).toMatch('Email');
    expect(email.placeholder).toMatch('Mock Email Placeholder');
    expect(password.label).toMatch('Password');
    expect(password.placeholder).toMatch('Mock Password Placeholder');

    expect({ username, email, password }).toMatchSnapshot();
  });

  it('does not apply default to fields without defaults', () => {
    const zoneinfoOptions: FormFieldOptions = {
      label: 'Zone Info',
      placeholder: 'Enter your zone',
      isRequired: false,
      labelHidden: true,
      order: 3,
      type: 'text',
    };
    const formFields = { signUp: { zoneinfo: zoneinfoOptions } };
    const state = generateMockState(formFields, 'username');

    const { zoneinfo } = getCustomFormFields('signUp', state);
    expect(zoneinfo).toStrictEqual(zoneinfoOptions);
  });

  it('applies defaults to known auth fields on forgotPassword with email loginMechanism', () => {
    const zoneinfoOptions: FormFieldOptions = {
      label: 'Zone Info',
      type: 'text',
      placeholder: 'Enter your Zone',
    };

    const formFields = {
      forgotPassword: {
        username: { label: 'Mock Email Label' }, // forgotPassword uses "username" as "email"
        password: { label: 'Mock Password Label' }, // known cognito attribute
        birthdate: { label: 'Mock Birthdate Label' }, // known cognito attribute
        zoneinfo: zoneinfoOptions, // cognito attribute without defaults
      },
    };

    const state = generateMockState(formFields, 'email');
    const result = getCustomFormFields('forgotPassword', state);

    expect(result).toMatchSnapshot();
    const { username, password, birthdate, zoneinfo } = result;

    expect(username.label).toMatch('Mock Email Label');
    expect(username.placeholder).toMatch('Enter your Email');

    expect(password.label).toMatch('Mock Password Label');
    expect(password.placeholder).toMatch('Enter your Password');

    expect(birthdate.label).toMatch('Mock Birthdate Label');
    expect(birthdate.placeholder).toMatch('Enter your Birthdate');

    expect(zoneinfo).toStrictEqual(zoneinfoOptions);
  });
});

describe('getFormFields', () => {
  const formFields: AuthFormFields = {
    signIn: {
      username: {
        label: 'Mock Label',
      },
    },
  };
  const mockState = generateMockState(formFields, 'username');

  it('keeps current-password on the customized sign-in password field', () => {
    const state = generateMockState(
      { signIn: { password: { placeholder: 'Your password' } } },
      'username'
    );

    expect(getFormFields('signIn', state).password).toMatchObject({
      placeholder: 'Your password',
      autocomplete: 'current-password',
    });
  });

  it('returns form fields with translations applied', () => {
    const route = 'signIn';
    const formFields = getFormFields(route, mockState);
    expect(formFields).toStrictEqual({
      password: {
        autocomplete: 'current-password',
        isRequired: true,
        label: 'Password',
        placeholder: 'Enter your Password',
        type: 'password',
      },
      username: {
        autocomplete: 'username',
        isRequired: true,
        label: 'Mock Label',
        placeholder: 'Enter your Username',
        type: 'text',
      },
    });
  });

  it('does not include QR field', () => {
    const route = 'confirmSignIn';
    const formFields = getFormFields(route, mockState);
    expect(formFields).not.toHaveProperty('QR');
  });
});

describe('getSortedFormFields', () => {
  const formFields: AuthFormFields = {
    signIn: {
      username: {
        label: 'Mock Label',
      },
    },
  };
  const mockState = generateMockState(formFields, 'username');

  it('returns a sorted array of form fields', () => {
    const route = 'signIn';
    const formFieldsArray = getSortedFormFields(route, mockState);

    expect(Array.isArray(formFieldsArray)).toBe(true);
  });
});
