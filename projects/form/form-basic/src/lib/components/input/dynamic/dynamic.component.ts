import { NgClass, NgTemplateOutlet } from '@angular/common';
import { Component, TemplateRef, input } from '@angular/core';

import { InputBase, InputDynamic } from '@ta/form-model';
import { LocalIconComponent } from '@ta/icons';
import { TranslatePipe } from '@ta/translation';
import { ButtonComponent } from '@ta/ui';
import { TaBaseComponent } from '@ta/utils';

@Component({
  selector: 'ta-input-dynamic',
  templateUrl: './dynamic.component.html',
  styleUrl: './dynamic.component.scss',
  imports: [NgClass, NgTemplateOutlet, LocalIconComponent, ButtonComponent, TranslatePipe],
})
export class DynamicComponent extends TaBaseComponent {
  inputsTemplate = input.required<TemplateRef<any>>();

  input = input.required<InputDynamic>();

  constructor() {
    super();
  }

  public add = () => {
    this.input().add();
  };

  public canRemove(index: string): boolean {
    return !isNaN(Number(index));
  }

  public remove = (index: string) => {
    this.input().remove(index);
  };

  public getKeys(): string[] {
    return Object.keys(this.input().inputsGroup);
  }

  public getInputs(key: string) {
    return this.input().inputsGroup[key];
  }

  public trackByFn(_: number, key: string) {
    return key;
  }

  public trackInputByFn(_: number, input: InputBase<any>) {
    return input.key;
  }
}
