import { Component } from '@angular/core';

import { InputLabel } from '@ta/form-model';
import { FontIconComponent } from '@ta/icons';
import { TranslatePipe } from '@ta/translation';
import { TextComponent, TitleComponent } from '@ta/ui';

import { TaAbstractInputComponent } from '../../abstract.component';

@Component({
  selector: 'ta-input-label',
  templateUrl: './label.component.html',
  styleUrl: './label.component.scss',
  imports: [TranslatePipe, TitleComponent, TextComponent, FontIconComponent],
})
export class LabelComponent extends TaAbstractInputComponent<InputLabel> {
  constructor() {
    super();
  }
}
