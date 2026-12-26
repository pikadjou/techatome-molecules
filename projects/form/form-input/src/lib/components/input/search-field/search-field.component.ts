import { Component, OnDestroy, OnInit, input, output, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

import { TranslateModule } from '@ngx-translate/core';

import { InputNumber, InputTextBox } from '@ta/form-model';
import { FontIconComponent } from '@ta/icons';
import { TaSizes } from '@ta/styles';
import { StopPropagationDirective } from '@ta/utils';

import { TaAbstractInputComponent } from '../../abstract.component';
import { InputLayoutComponent } from '../../input-layout/input-layout.component';

@Component({
  selector: 'ta-search-field',
  host: { '(window:keyup)': 'keyPress($event)' },
  templateUrl: './search-field.component.html',
  styleUrl: './search-field.component.scss',
  imports: [FontIconComponent, StopPropagationDirective, ReactiveFormsModule, TranslateModule, InputLayoutComponent],
})
export class SearchFieldComponent
  extends TaAbstractInputComponent<InputTextBox | InputNumber>
  implements OnInit, OnDestroy
{
  isOpen = input<boolean>(false);

  placeholder = input<string>('');

  space = input<boolean>(true);

  type = input<TaSizes>('sm');

  valueCompleted = output<string | number>();

  public readonly isDeployed = signal(false);
  public readonly focusTextBox = signal(false);

  constructor() {
    super();
  }
  override ngOnInit() {
    super.ngOnInit();
    this.isDeployed.set(this.isOpen());
    if (this.input().value) {
      this.isDeployed.set(true);
    }
    this.input().createFormControl();
  }

  override ngOnDestroy() {
    super.ngOnDestroy();
    this.input().destroy();
  }

  public iconClicked() {
    if (!this.isDeployed()) {
      this.isDeployed.set(true);
      return;
    }
    // Always emit so consumers can react to explicit clear (empty value = clear signal)
    this.valueCompleted.emit(this.input().value ?? '');
    if (!this.input().value && !this.isOpen()) {
      this.isDeployed.set(false);
    }
  }

  public focus() {
    this.focusTextBox.set(true);
  }

  public focusOut() {
    this.focusTextBox.set(false);
    if (!this.isOpen()) {
      this.isDeployed.set(!!this.input().value);
    }
  }

  public keyPress = (event: KeyboardEvent): void => {
    if (event.key === 'Enter') {
      this.iconClicked();
    }
  };
}
