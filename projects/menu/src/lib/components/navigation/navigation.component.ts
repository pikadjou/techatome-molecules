import { AsyncPipe, NgClass, NgTemplateOutlet } from '@angular/common';
import { Component, ElementRef, Injector, OnInit, afterNextRender, inject, input, signal } from '@angular/core';
import { RouterModule } from '@angular/router';

import { TranslateModule } from '@ngx-translate/core';
import { Observable } from 'rxjs';

import { FontIconComponent } from '@ta/icons';
import { TaSizes } from '@ta/styles';
import { SwiperLightComponent } from '@ta/ui';
import { TaAbstractComponent, TypedTemplateDirective } from '@ta/utils';

import { getFontIcon, hasFontIcon } from '../../helpers/icon-manager';
import { MenuAction } from '../../models/menu/item/action';
import { MenuBase } from '../../models/menu/item/base';
import { Menu, MenuIcon } from '../../models/public-api';
import { TaTranslationMenu } from '../../translation.service';

@Component({
  selector: 'ta-menu-navigation',
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.scss',
  imports: [
    NgClass,
    NgTemplateOutlet,
    RouterModule,
    TranslateModule,
    FontIconComponent,
    TypedTemplateDirective,
    AsyncPipe,
    SwiperLightComponent,
  ],
})
export class NavigationComponent extends TaAbstractComponent implements OnInit {
  menu = input.required<Menu>();

  container = input.required<'tags' | 'tab' | 'submenu'>();

  swiper = input<boolean>(false);

  options = input<{
    spaceElement?: TaSizes | null;
  }>({});

  manuallyChanged$ = input<Observable<string>>();

  readonly hasFontIcon = hasFontIcon;
  readonly getFontIcon = getFontIcon;

  public readonly typeItem!: { item: MenuBase | MenuAction | MenuIcon };
  public readonly activeKey = signal<string>('');

  private readonly _host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly _injector = inject(Injector);

  constructor() {
    super();
    TaTranslationMenu.getInstance();
  }

  ngOnInit() {
    const defaultOpen = this.menu().elements.find(e => e.defaultOpen);

    if (!defaultOpen || !defaultOpen.callback) {
      return;
    }
    this.callback(defaultOpen);

    const manuallyChanged = this.manuallyChanged$();
    if (manuallyChanged) {
      this._registerSubscription(
        manuallyChanged.subscribe({
          next: (key: string) => {
            const found = this.menu().elements.find(element => element.key === key);
            if (found) {
              this.callback(found);
            }
          },
        })
      );
    }
  }

  public getSpaceClass() {
    if (this.options().spaceElement === null) {
      return '';
    }
    return `g-space-${this.options().spaceElement ?? 'lg'}`;
  }
  public getLink(item: MenuIcon | MenuAction | MenuBase) {
    if (item.link && item.link !== '') {
      return item.link;
    }

    return ''; // TODO this._navigationService.currentPageUrl;
  }

  public callback(item: MenuBase) {
    if (item.disabled) {
      return;
    }
    this.activeKey.set(item.key);
    if (item.callback) {
      item.callback();
    }
    this._revealActive();
  }

  /** Un onglet-lien devient actif par le routeur : on amène à l'écran celui qu'on vient de toucher. */
  public reveal(event: Event) {
    this._scrollIntoBar(event.currentTarget as HTMLElement | null);
  }

  /**
   * Sur un écran étroit la barre défile : l'onglet actif peut se trouver hors champ. Une fois la
   * classe `active` rendue, on fait défiler la barre jusqu'à lui.
   */
  private _revealActive() {
    afterNextRender(
      () => this._scrollIntoBar(this._host.nativeElement.querySelector<HTMLElement>('.item-container.active')),
      { injector: this._injector }
    );
  }

  /** `nearest` sur les deux axes : la barre défile, la page ne bouge pas. */
  private _scrollIntoBar(element: HTMLElement | null) {
    element?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
  }

  public isActive(item: MenuBase) {
    return item.key === this.activeKey();
  }
}
