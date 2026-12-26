import { Component, input, computed } from '@angular/core';

import { TranslateModule } from '@ngx-translate/core';

import { FontIconComponent } from '@ta/icons';
import { MessageLevel } from '@ta/utils';

import { TaTranslationUI } from '../../../translation.service';

@Component({
  selector: 'ta-typed-message',
  templateUrl: './typed-message.component.html',
  styleUrl: './typed-message.component.scss',
  imports: [FontIconComponent, TranslateModule],
})
export class TypedMessageComponent {
  text = input.required<string>();
  type = input.required<MessageLevel>();

  readonly icon = computed(() => {
    switch (this.type()) {
      case 'danger':
        return 'error_outline';
      case 'success':
        return 'check_circle_outline';
      case 'info':
        return 'help_outline';
      case 'warning':
        return 'warning_amber';
      default:
        return '';
    }
  });

  constructor() {
    TaTranslationUI.getInstance();
  }
}
