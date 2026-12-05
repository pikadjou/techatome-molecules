import { AsyncPipe, NgTemplateOutlet } from '@angular/common';
import { Component, input, signal } from '@angular/core';

import { FontIconComponent } from '@ta/icons';
import { TaState } from '@ta/styles';
import { TaBaseComponent } from '@ta/utils';

import { ButtonComponent } from '../../../components/ui/button/button.component';
import { LayoutFullPanelComponent } from '../layout-full-panel/layout-full-panel.component';

type Panel = 'left' | 'right' | 'center';

@Component({
  selector: 'ta-layout-flex',
  templateUrl: './layout-flex.component.html',
  styleUrl: './layout-flex.component.scss',
  imports: [NgTemplateOutlet, AsyncPipe, FontIconComponent, ButtonComponent, LayoutFullPanelComponent],
})
export class LayoutFlexComponent extends TaBaseComponent {
  allowClose = input<boolean>(false);

  constructor() {
    super();
    this._registerSubscription(
      this.breakpoints.isLessThanLG$.subscribe(value => {
        if (value) {
          this.view.set(['left']);
        } else {
          this.view.set(['left', 'right', 'center']);
        }
      })
    );
  }
  public readonly view = signal<Panel[]>(['left', 'right', 'center']);

  public state(panel: Panel): TaState {
    if (!this.onlyOne()) {
      return 'classic';
    }
    return this.has(panel) ? 'disabled' : 'classic';
  }
  public onlyOne() {
    return this.view().length === 1;
  }
  public has(panel: Panel) {
    return this.view().includes(panel);
  }

  public toggle(panel: Panel) {
    this.view.update(view => (view.includes(panel) ? view.filter(v => v !== panel) : [...view, panel]));
  }
}
