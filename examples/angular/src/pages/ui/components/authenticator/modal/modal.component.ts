import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Amplify } from 'aws-amplify';

import awsExports from './aws-exports';

@Component({
  selector: 'modal',
  standalone: false,
  templateUrl: 'modal.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class ModalComponent {
  constructor() {
    Amplify.configure(awsExports);
  }
}
