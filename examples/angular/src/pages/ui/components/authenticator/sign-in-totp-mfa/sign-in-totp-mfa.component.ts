import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Amplify } from 'aws-amplify';

import awsExports from './aws-exports';

@Component({
  selector: 'sign-in-totp-mfa',
  standalone: false,
  templateUrl: 'sign-in-totp-mfa.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class SignInTOTPMFAComponent {
  public formFields = {
    setupTotp: { QR: { totpIssuer: 'My Web App' } },
  };
  constructor() {
    Amplify.configure(awsExports);
  }
}
