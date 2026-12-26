import { Component, signal } from '@angular/core';

import { Subject } from 'rxjs';

import { FontIconComponent } from '@ta/icons';
import { LayoutContentComponent, LayoutPanelComponent, LayoutWithPanelComponent, LinkComponent } from '@ta/ui';

import { FiltersFormComponent } from './form/filters-form.component';

@Component({
  selector: 'ta-filters',
  templateUrl: './filters.component.html',
  styleUrl: './filters.component.scss',
  imports: [
    FontIconComponent,
    LinkComponent,
    LayoutWithPanelComponent,
    LayoutPanelComponent,
    FiltersFormComponent,
    LayoutContentComponent,
  ],
})
export class FiltersComponent {
  public readonly isFilterOpen = signal(false);

  public askValidation$ = new Subject<null>();

  public changeFilterOpen() {
    if (this.isFilterOpen()) {
      this.askValidation$.next(null);
    }
    this.isFilterOpen.update(open => !open);
  }
}
