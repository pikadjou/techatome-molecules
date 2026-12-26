import { NgTemplateOutlet } from '@angular/common';
import { Component, TemplateRef, input } from '@angular/core';
import { MatExpansionModule } from '@angular/material/expansion';

import { TaBaseComponent } from '@ta/utils';

export interface ExpansionPanelInput {
  title: TemplateRef<any>;
  content: TemplateRef<any>;
  context?: object;
}
@Component({
  selector: 'ta-expansion-panel',
  templateUrl: './expansion-panel.component.html',
  styleUrl: './expansion-panel.component.scss',
  imports: [MatExpansionModule, NgTemplateOutlet],
})
export class TaExpansionPanelComponent extends TaBaseComponent {
  templates = input<ExpansionPanelInput[]>([]);

  constructor() {
    super();
  }
}
