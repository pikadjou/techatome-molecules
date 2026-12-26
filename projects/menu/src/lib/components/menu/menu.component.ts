import { AsyncPipe, NgClass } from '@angular/common';
import { Component, input, computed } from '@angular/core';

import { TaBaseComponent } from '@ta/utils';

import { Menu } from '../../models/menu/menu';
import { MenuItemComponent } from './item/menu-item.component';

@Component({
  selector: 'ta-menu',
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss',
  imports: [NgClass, AsyncPipe, MenuItemComponent],
})
export class MenuComponent extends TaBaseComponent {
  menu = input.required<Menu>();

  container = input.required<'second' | 'overflow' | 'main' | 'panel'>();

  readonly containerCss = computed(() => {
    switch (this.container()) {
      case 'overflow':
        return 'overflow vertical';
      case 'second':
        return 'second ' + this.menu().direction;
      case 'main':
        return 'main-nav ' + this.menu().direction;
      default:
        return '';
    }
  });

  constructor() {
    super();
  }
}
