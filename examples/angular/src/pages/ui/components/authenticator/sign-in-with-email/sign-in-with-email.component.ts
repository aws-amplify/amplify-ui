import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Amplify } from 'aws-amplify';
import awsExports from './aws-exports';

@Component({
  selector: 'sign-in-with-email',
  standalone: false,
  templateUrl: 'sign-in-with-email.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class SignInWithEmailComponent {
  public formFields = {
    signIn: {
      username: {
        placeholder: 'Enter your cool email',
      },
    },
    confirmVerifyUser: {
      confirmation_code: {
        label: 'New Label',
        placeholder: 'Enter your Confirmation Code:',
        isRequired: false,
      },
    },
  };

  constructor() {
    Amplify.configure(awsExports);
  }
}
