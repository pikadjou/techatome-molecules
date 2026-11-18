import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';

import { InputBase } from '@ta/form-model';

import { shownErrors } from '../../helpers/input-signals';

import { FormLabelComponent } from '../label/label.component';
import { InputErrorComponent } from './input-error/input-error.component';

@Component({
  selector: 'ta-input-layout',
  templateUrl: './input-layout.component.html',
  styleUrl: './input-layout.component.scss',
  imports: [FormLabelComponent, InputErrorComponent, NgClass],
})
export class InputLayoutComponent {
  input = input.required<InputBase<any>>();

  public readonly errors = shownErrors(this.input);
}
