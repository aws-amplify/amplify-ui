import { ChangeDetectionStrategy, Component } from '@angular/core';

import { Amplify } from 'aws-amplify';
import awsExports from './aws-exports';

@Component({
  selector: 'sign-up-with-phone',
  standalone: false,
  templateUrl: 'sign-up-with-phone.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class SignUpWithPhoneComponent {
  constructor() {
    Amplify.configure(awsExports);
  }
}
