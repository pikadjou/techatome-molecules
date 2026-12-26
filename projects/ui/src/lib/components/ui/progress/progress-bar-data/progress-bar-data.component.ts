import { NgClass } from '@angular/common';
import { Component, input, computed } from '@angular/core';

import { TranslateModule } from '@ngx-translate/core';

import { MaterialIconComponent } from '@ta/icons';

import { TaTranslationUI } from '../../../../translation.service';
import { ProgressBarComponent } from '../../progress-bar/progress-bar.component';
import { TitleComponent } from '../../title/title.component';

@Component({
  selector: 'ta-progress-bar-data',
  templateUrl: './progress-bar-data.component.html',
  styleUrl: './progress-bar-data.component.scss',
  imports: [NgClass, MaterialIconComponent, TranslateModule, TitleComponent, ProgressBarComponent],
})
export class ProgressBarDataComponent {
  current = input<number | undefined>(undefined);

  max = input<number | undefined>(undefined);

  title = input.required<string>();

  titleIcon = input<string | undefined>(undefined);

  /**
   * @deprecated
   */
  description = input<string | undefined>(undefined);

  rightText = input<{ text: string; colorClass?: string } | undefined>(undefined);

  readonly progressValue = computed(() => {
    const currentVal = this.current();
    const maxVal = this.max();
    if ((currentVal || currentVal === 0) && (maxVal || maxVal === 0)) return `${currentVal}/${maxVal}`;

    return (currentVal ?? maxVal)?.toString() ?? '';
  });

  constructor() {
    TaTranslationUI.getInstance();
  }
}
