import { Component, input } from '@angular/core';

import { InputBase } from '@ta/form-model';

import { shownErrors } from '../../../helpers/input-signals';
import { TranslatePipe } from '@ta/translation';

@Component({
  selector: 'ta-input-error',
  templateUrl: './input-error.component.html',
  styleUrl: './input-error.component.scss',
  imports: [TranslatePipe],
})
export class InputErrorComponent {
  input = input.required<InputBase<any>>();

  public readonly errors = shownErrors(this.input);
}
