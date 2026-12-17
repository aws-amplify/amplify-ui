import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { translations } from '@aws-amplify/ui-angular';
import awsExports from './aws-exports';
import { Amplify } from 'aws-amplify';
import { I18n } from 'aws-amplify/utils';

@Component({
  selector: 'i18n',
  standalone: false,
  templateUrl: 'i18n.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class I18nComponent implements OnInit, OnDestroy {
  constructor() {
    Amplify.configure(awsExports);
  }

  ngOnInit(): void {
    I18n.putVocabularies(translations);
    I18n.setLanguage('ja');
    I18n.putVocabulariesForLanguage('ja', {
      'Sign In': 'Sign In Custom',
      'User does not exist.': 'Error with your user',
    });
  }

  ngOnDestroy(): void {
    I18n.setLanguage('en'); // reset the languages back
  }
}
