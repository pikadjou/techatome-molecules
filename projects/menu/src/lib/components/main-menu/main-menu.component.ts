import { NgClass, NgTemplateOutlet } from '@angular/common';
import { Component, TemplateRef, inject, input, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatExpansionModule } from '@angular/material/expansion';

import { FontIconComponent } from '@ta/icons';
import { LogoComponent } from '@ta/ui';
import { TaBaseComponent, TaSharedMenuService } from '@ta/utils';

import { Menu } from '../../models/menu/menu';
import { MenuComponent } from '../menu/menu.component';

/** `surface` : bandeau blanc ; `brand` : bandeau de marque plein, navigation inversée. */
export type MainMenuTone = 'surface' | 'brand';

@Component({
  selector: 'ta-main-menu',
  templateUrl: './main-menu.component.html',
  styleUrl: './main-menu.component.scss',
  imports: [NgClass, LogoComponent, MenuComponent, MatExpansionModule, NgTemplateOutlet, FontIconComponent],
})
export class MainMenuComponent extends TaBaseComponent {
  menuMain = input.required<Menu>();

  tone = input<MainMenuTone>('surface');

  /** Bloc de marque projeté à la place du logo. */
  logoTemplate = input<TemplateRef<any>>();

  menuUser = input<Menu>();

  userMenuTemplate = input<TemplateRef<any>>();

  direction = input<'horizontal' | 'vertical'>('vertical');

  /** Force le menu replié (burger) au-delà du mobile, quand les entrées ne tiennent pas sur la largeur. */
  collapsed = input<boolean>(false);

  private _sharedMenu = inject(TaSharedMenuService);

  /** Suit la largeur de l'écran : `breakpoints.isMobile` n'est lu qu'une fois, au chargement. */
  public readonly isMobileView = toSignal(this.breakpoints.isMobile$, { initialValue: this.breakpoints.isMobile });

  public readonly isPanelOpen = signal(false);

  public navigateToHome() {
    this._router.navigate(['/']);
  }
  public toggleView() {
    this._sharedMenu.isMinimized$.next(!this._sharedMenu.isMinimized$.getValue());
  }

  public toggleMobilePanel() {
    this.isPanelOpen.update(open => !open);
  }

  public closeMobilePanel() {
    this.isPanelOpen.set(false);
  }
}
