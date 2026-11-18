import { CommonModule } from '@angular/common';
import { Component, Inject, Optional, TemplateRef, input } from '@angular/core';

import { MENU_MAX_HEIGHT, MENU_TEMPLATE } from '../overlay.service';

@Component({
  selector: 'ta-default-panel',
  templateUrl: './default-panel.component.html',
  styleUrl: './default-panel.component.scss',
  host: {
    style: 'display: block; width: 100%;',
  },
  imports: [CommonModule],
})
export class TaDefaultPanelComponent {
  template = input<TemplateRef<any> | undefined>(undefined);

  constructor(
    @Optional() @Inject(MENU_TEMPLATE) public templateRef: TemplateRef<any>,
    @Optional() @Inject(MENU_MAX_HEIGHT) public maxHeight: number
  ) {}
}
