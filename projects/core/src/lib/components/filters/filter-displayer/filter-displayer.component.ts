import { NgTemplateOutlet } from '@angular/common';
import { Component, TemplateRef, inject, input, output, signal, viewChild } from '@angular/core';
import { MatBottomSheet } from '@angular/material/bottom-sheet';

import { InputBase } from '@ta/form-model';
import { FontIconComponent } from '@ta/icons';
import { BottomSheetTemplateGenericComponent, BottomSheetTemplateGenericParams } from '@ta/menu';
import { ButtonComponent, LayoutFullPanelComponent } from '@ta/ui';
import { TaBaseComponent } from '@ta/utils';

import { FilterContainerComponent } from '../filter-container/filter-container.component';

@Component({
  selector: 'ta-filter-displayer',
  templateUrl: './filter-displayer.component.html',
  styleUrl: './filter-displayer.component.scss',
  imports: [NgTemplateOutlet, FontIconComponent, LayoutFullPanelComponent, FilterContainerComponent, ButtonComponent],
})
export class FilterDisplayerComponent extends TaBaseComponent {
  form = input<InputBase<any>[]>([]);

  iconType = input<string>('filter');

  container = input<'button' | 'link'>('button');

  filtersSelected = output<any>();

  filterTemplate = viewChild.required<TemplateRef<void>>('filterTemplate');

  public readonly isFilterOpen = signal(false);

  public readonly mobileDetection = this.breakpoints.isMobile;

  private _setFilterOpen(value: boolean) {
    this.isFilterOpen.set(value);

    if (this.mobileDetection) {
      if (value) {
        this._bottomSheet.open<BottomSheetTemplateGenericComponent, BottomSheetTemplateGenericParams<null>>(
          BottomSheetTemplateGenericComponent,
          {
            panelClass: 'no-padding',
            data: {
              template: this.filterTemplate(),
              context: null,
            },
          }
        );
      } else {
        this._bottomSheet.dismiss();
      }
    }
  }

  private _bottomSheet = inject(MatBottomSheet);

  constructor() {
    super();
  }

  public selected(filters: any) {
    this.filtersSelected.emit(filters);
    this.close();
  }

  public open() {
    this._setFilterOpen(true);
  }
  public close() {
    this._setFilterOpen(false);
  }
}
