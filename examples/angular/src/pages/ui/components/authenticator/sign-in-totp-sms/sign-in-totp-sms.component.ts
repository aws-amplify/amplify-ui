import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Amplify } from 'aws-amplify';

import awsExports from './aws-exports';

@Component({
  selector: 'sign-in-totp-sms',
  standalone: false,
  templateUrl: 'sign-in-totp-sms.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class SignInTOTPSMSComponent {
  constructor() {
    Amplify.configure(awsExports);
  }
}
