import { NgClass, NgTemplateOutlet } from '@angular/common';
import { Component, OnInit, input, signal, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatMenuModule, MatMenuTrigger } from '@angular/material/menu';
import { RouterModule } from '@angular/router';

import { TranslateModule } from '@ngx-translate/core';

import { FontIconComponent } from '@ta/icons';
import { NotificationBadgeComponent, TaModalComponent } from '@ta/ui';
import { TaBaseComponent, TypedTemplateDirective } from '@ta/utils';

import { getFontIcon, getIcon, hasFontIcon, hasIconImage } from '../../../helpers/icon-manager';
import { MenuAction } from '../../../models/menu/item/action';
import { MenuBase } from '../../../models/menu/item/base';
import { MenuIcon } from '../../../models/menu/item/icon';
import { MenuPanel } from '../../../models/menu/item/panel';
import { TaTranslationMenu } from '../../../translation.service';

@Component({
  selector: 'ta-menu-item',
  templateUrl: './menu-item.component.html',
  styleUrl: './menu-item.component.scss',
  imports: [
    NgClass,
    NgTemplateOutlet,
    RouterModule,
    MatMenuModule,
    TranslateModule,
    FontIconComponent,
    NotificationBadgeComponent,
    TaModalComponent,
    TypedTemplateDirective,
  ],
})
export class MenuItemComponent extends TaBaseComponent implements OnInit {
  item = input.required<MenuIcon | MenuAction | MenuBase | MenuPanel>();

  styleType = input<String>('bloc');

  triggerMenu = viewChild.required(MatMenuTrigger);

  public readonly typeToken!: MenuIcon | MenuAction | MenuBase | MenuPanel;
  public isOpen: boolean = false;
  public isMobileModalOpen = signal(false);

  /** Suit la largeur de l'écran : `breakpoints.isLessThanXS` n'est lu qu'une fois, au chargement. */
  public readonly isMobileView = toSignal(this.breakpoints.isLessThanXS$, {
    initialValue: this.breakpoints.isLessThanXS,
  });

  constructor() {
    super();
    TaTranslationMenu.getInstance();
  }

  ngOnInit() {
    this.isOpen = this.item().defaultOpen;
  }

  public getStyleType() {
    return this.styleType() + ' ' + this.item().style;
  }

  public hasFontIcon(): boolean {
    return hasFontIcon(this.item());
  }

  public hasIconImage(): boolean {
    return hasIconImage(this.item());
  }

  public getIcon() {
    return getIcon(this.item());
  }

  public getFontIcon() {
    return getFontIcon(this.item());
  }

  public hasChild(): boolean {
    return this.item().children.length > 0;
  }

  public toggle() {
    this.isOpen = !this.isOpen;
  }

  public getTemplate() {
    if (this.item().isMenuPanel) {
      return (<MenuPanel>this.item()).template;
    }
    return null;
  }

  public trackByFn(index: any, item: MenuBase) {
    return this.item() + '-' + item.key;
  }

  /**
   * Un item à panneau s'ouvre aussi au survol : sur une barre horizontale, on parcourt les
   * rubriques à la souris sans cliquer. Sans panneau, ou sur mobile, le survol ne fait rien.
   */
  public openPanelOnHover() {
    if (this.getTemplate() && !this.isMobileView()) {
      this.triggerMenu().openMenu();
    }
  }

  public executeCallback() {
    if (!this.getTemplate()) {
      this.item().callback?.();
    } else if (this.isMobileView()) {
      this.isMobileModalOpen.set(true);
    } else {
      this.openPanelOnHover();
    }
  }

  public getLink() {
    if (this.item().link && this.item().link !== '') return this.item().link;

    return '';
  }
}
