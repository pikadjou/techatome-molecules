import { AsyncPipe, NgClass } from '@angular/common';
import { Component } from '@angular/core';

import { InputRadio } from '@ta/form-model';
import { LocalIconComponent } from '@ta/icons';
import { TaSizes } from '@ta/styles';
import { TranslatePipe } from '@ta/translation';

import { TaAbstractInputComponent } from '../../abstract.component';
import { InputErrorComponent } from '../../input-layout/input-error/input-error.component';
import { FormLabelComponent } from '../../label/label.component';

@Component({
  selector: 'ta-input-radio',
  templateUrl: './radio.component.html',
  styleUrl: './radio.component.scss',
  imports: [NgClass, AsyncPipe, LocalIconComponent, FormLabelComponent, InputErrorComponent, TranslatePipe],
})
export class RadioComponent extends TaAbstractInputComponent<InputRadio<any>> {
  constructor() {
    super();
  }

  public iconSize(option: { name?: string }): TaSizes {
    return this.hasLabel(option) ? 'xs' : 'sm';
  }

  public hasLabel(option: { name?: string }): boolean {
    return !!option.name && option.name.length > 0;
  }

  onOptionClicked(optionId: any) {
    if (this.input().disabled) return;

    if (this.input().value === optionId) {
      this.input().formControl?.setValue(null);
    } else {
      this.input().formControl?.setValue(optionId);
    }
  }
}
