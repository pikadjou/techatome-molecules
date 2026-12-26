import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';

import { FontIconComponent } from '@ta/icons';
import { ColorType, TaSizes } from '@ta/styles';

@Component({
  selector: 'ta-wrapped-icon',
  templateUrl: './wrapped-icon.component.html',
  styleUrl: './wrapped-icon.component.scss',
  imports: [NgClass, FontIconComponent],
})
export class WrappedIconComponent {
  size = input<TaSizes>('md');

  type = input<ColorType>('default');

  icon = input.required<string>();

  public getClass(): string {
    return `wrapped-icon-${this.type()} ${this.size()}`;
  }
}
