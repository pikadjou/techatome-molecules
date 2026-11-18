import { Component, computed } from '@angular/core';

import { InputImages } from '@ta/form-model';
import { UserLogoComponent } from '@ta/ui';

import { TaAbstractInputComponent } from '../../abstract.component';
import { inputValue } from '../../../helpers/input-signals';

@Component({
  selector: 'ta-input-image',
  templateUrl: './input-image.component.html',
  styleUrl: './input-image.component.scss',
  imports: [UserLogoComponent],
})
export class InputImageComponent extends TaAbstractInputComponent<InputImages> {
  private readonly _value = inputValue(this.input);

  public readonly selection = computed(() => this._value()?.map(value => value.url));

  public readonly userInfo = computed(
    () =>
      this.selection()?.map(selection => ({
        picture: selection,
        firstname: '',
        lastname: '',
      }))[0]
  );

  public readonly isLimitReached = computed(() => {
    const limit = this.input().limit;
    if (limit == null) {
      return false;
    }
    return (this._value()?.length ?? 0) >= limit;
  });
}
