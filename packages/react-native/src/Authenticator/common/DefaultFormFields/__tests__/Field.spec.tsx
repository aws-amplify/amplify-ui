import React from 'react';
import { render } from '@testing-library/react-native';

import Field from '../Field';

describe('Field', () => {
  it('uses the email keyboard for email fields', () => {
    const { getByTestId } = render(
      <Field type="email" label="Email" disabled={false} testID="input" />
    );
    expect(getByTestId('input').props.keyboardType).toBe('email-address');
    expect(getByTestId('input').props.autoCorrect).toBe(false);
  });

  it('allows keyboardType to be overridden on email fields', () => {
    const { getByTestId } = render(
      <Field
        type="email"
        label="Email"
        disabled={false}
        testID="input"
        keyboardType="default"
      />
    );
    expect(getByTestId('input').props.keyboardType).toBe('default');
  });

  it('does not set an email keyboard for default text fields', () => {
    const { getByTestId } = render(
      <Field type="default" label="Name" disabled={false} testID="input" />
    );
    expect(getByTestId('input').props.keyboardType).toBeUndefined();
  });
});
