import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AuthenticatorService } from '@aws-amplify/ui-angular';
import { Amplify } from 'aws-amplify';

import { signIn, signOut } from 'aws-amplify/auth';

import awsExports from './aws-exports';

@Component({
  selector: 'auth-status',
  standalone: false,
  templateUrl: 'auth-status.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class AuthStatusComponent {
  authenticator = inject(AuthenticatorService);

  constructor() {
    Amplify.configure(awsExports);
  }

  get isAuthenticated(): boolean {
    return this.authenticator.authStatus === 'authenticated';
  }

  signOut(): void {
    signOut();
  }

  handleSubmit(event: Event): void {
    event.preventDefault();

    const formData = new FormData(event.target as HTMLFormElement);
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    signIn(Object.fromEntries(formData) as any);
  }
}
