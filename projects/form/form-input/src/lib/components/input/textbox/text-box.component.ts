import { Component, OnInit, input, signal, computed } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

import { InputTextBox } from '@ta/form-model';
import { FontIconComponent } from '@ta/icons';

import { TaAbstractInputComponent } from '../../abstract.component';
import { InputLayoutComponent } from '../../input-layout/input-layout.component';
import { TextareaComponent } from '../textarea/textarea.component';

@Component({
  selector: 'ta-input-textbox',
  templateUrl: './text-box.component.html',
  styleUrl: './text-box.component.scss',
  imports: [FontIconComponent, ReactiveFormsModule, TextareaComponent, InputLayoutComponent],
})
export class TextBoxComponent extends TaAbstractInputComponent<InputTextBox, string> implements OnInit {
  space = input<boolean>(true);

  public readonly hide = signal(false);

  public readonly isPassword = computed(() => this.input().type === 'password');

  constructor() {
    super();
  }

  override ngOnInit() {
    super.ngOnInit();
    if (this.isPassword()) {
      this.hide.set(true);
    }
  }

  public iconClicked() {
    this.input().iconClicked?.();
  }
}
