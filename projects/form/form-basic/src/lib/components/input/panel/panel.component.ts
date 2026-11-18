import { AsyncPipe, NgClass, NgTemplateOutlet } from '@angular/common';
import { Component, TemplateRef, input } from '@angular/core';

import { InputPanel } from '@ta/form-model';
import { FontIconComponent } from '@ta/icons';
import { TranslatePipe } from '@ta/translation';
import { TitleComponent } from '@ta/ui';
import { TaBaseComponent } from '@ta/utils';

@Component({
  selector: 'ta-form-panel',
  templateUrl: './panel.component.html',
  styleUrl: './panel.component.scss',
  imports: [NgClass, AsyncPipe, NgTemplateOutlet, TranslatePipe, TitleComponent, FontIconComponent],
})
export class PanelComponent extends TaBaseComponent {
  inputsTemplate = input.required<TemplateRef<any>>();

  panel = input.required<InputPanel>();

  constructor() {
    super();
  }
}
