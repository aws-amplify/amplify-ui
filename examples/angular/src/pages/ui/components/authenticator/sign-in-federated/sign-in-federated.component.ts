import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Amplify } from 'aws-amplify';
import awsExports from './aws-exports';

@Component({
  selector: 'sign-in-federated',
  standalone: false,
  templateUrl: 'sign-in-federated.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class SignInFederatedComponent {
  constructor() {
    Amplify.configure(awsExports);
  }
}
