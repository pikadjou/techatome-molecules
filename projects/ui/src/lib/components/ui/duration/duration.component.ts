import { Component, computed, input } from '@angular/core';

import { TranslateModule } from '@ngx-translate/core';
import { Duration, intervalToDuration } from 'date-fns';

import { Logger } from '@ta/server';
import { PluralTranslatePipe } from '@ta/utils';

import { TaTranslationUI } from '../../../translation.service';

@Component({
  selector: 'ta-duration',
  templateUrl: './duration.component.html',
  styleUrl: './duration.component.scss',
  imports: [TranslateModule, PluralTranslatePipe],
})
export class DurationComponent {
  startDate = input<number | string>(Date.now());

  endDate = input<number | string>(Date.now());

  public readonly interval = computed<Duration | null>(() => {
    if (!this.startDate() || !this.endDate()) {
      Logger.LogError('startDate or endDate is missing');
      return null;
    }
    try {
      return intervalToDuration({
        start: new Date(this.startDate()),
        end: new Date(this.endDate()),
      });
    } catch (error) {
      Logger.LogError('Invalid date format:', error);
      return null;
    }
  });

  constructor() {
    TaTranslationUI.getInstance();
  }
}
