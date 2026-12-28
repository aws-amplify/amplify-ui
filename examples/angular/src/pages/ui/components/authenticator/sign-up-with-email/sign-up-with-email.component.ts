import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
} from '@angular/core';

import { Amplify } from 'aws-amplify';
import { signUp, SignUpInput } from 'aws-amplify/auth';
import { I18n } from 'aws-amplify/utils';
import { AuthenticatorService, translations } from '@aws-amplify/ui-angular';

import awsExports from './aws-exports';
import type { AuthStatus } from '@aws-amplify/ui';

Amplify.configure(awsExports);

@Component({
  selector: 'sign-up-with-email',
  standalone: false,
  templateUrl: 'sign-up-with-email.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class SignUpWithEmailComponent implements OnInit {
  public formFields = {
    confirmSignUp: {
      confirmation_code: {
        placeholder: 'Enter the code given',
        isRequired: true,
      },
    },
  };
  services = {
    async handleSignUp(input: SignUpInput): ReturnType<typeof signUp> {
      // custom username and email
      const customUsername = input.username.toLowerCase();
      const customEmail = input.options?.userAttributes?.email?.toLowerCase();
      return signUp({
        ...input,
        username: customUsername,
        options: {
          ...input?.options,
          userAttributes: {
            ...input?.options?.userAttributes,
            email: customEmail,
          },
        },
      });
    },
  };

  authenticator = inject(AuthenticatorService);

  get authStatus(): AuthStatus {
    return this.authenticator.authStatus;
  }

  ngOnInit(): void {
    I18n.putVocabularies(translations);
    I18n.setLanguage('en');
    I18n.putVocabulariesForLanguage('en', {
      'Your code is on the way. To log in, enter the code we emailed to':
        'Enter this code:',
      'It may take a minute to arrive':
        'It will take several minutes to arrive',
    });
  }
}
