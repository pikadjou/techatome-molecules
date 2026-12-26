import { NgClass, NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';

import { createRange } from '@ta/utils';

import { Placeholder } from './config';

@Component({
  selector: 'ta-placeholder',
  templateUrl: './placeholder.component.html',
  styleUrl: './placeholder.component.scss',
  imports: [NgTemplateOutlet, NgClass],
})
export class PlaceholderComponent {
  placeholder = input.required<Placeholder>();

  constructor() {}

  public getFakeArray(num: number): Array<number> {
    return createRange(num);
  }

  public getColClass(gridSize: number | undefined): string {
    return gridSize ? `ph-col-${gridSize}` : '';
  }

  public getAttributesClass(attributes: string[]): string {
    return attributes ? attributes.join(' ') : '';
  }
}
