import { InputPanel, InputTextBox } from '@ta/form-model';

import { Filter } from '../types';
import { BaseCol } from './base-col';

export class NumberCol extends BaseCol<number> {
  public override getInputForm() {
    return new InputPanel({
      key: 'number-panel',
      contentClass: 'row g-0',
      children: [
        // Un champ texte de type nombre, pas `InputNumber` : celui-ci ramène un champ vide à 0, et un
        // filtre « 0 » pré-rempli laisse croire qu'un critère s'applique.
        new InputTextBox<number | null>({
          key: this.key(),
          label: this.inputLabel(),
          step: '1',
          type: 'number',
          value: this.filterValues()[0] ?? null,
        }),
      ],
    });
  }

  public override formatInputForm(data: any): Filter | null {
    const value = data[this.key()];

    if (!value) {
      return null;
    }

    return {
      field: this.key(),
      type: '=',
      value: Number(value),
    };
  }
}
