import { NgClass } from '@angular/common';
import { Component, InjectionToken, inject, input, signal } from '@angular/core';

import { FlagIconComponent, FontIconComponent } from '@ta/icons';
import { TaTranslationService, TranslatePipe } from '@ta/translation';
import {
  ListContainerComponent,
  ListElementComponent,
  ListTagComponent,
  ListTitleComponent,
  OverlayMenuConfig,
  TaOverlayPanelComponent,
} from '@ta/ui';

export type TaLanguageConfig = { id: string; name: string };

export const TA_LANGUAGES = new InjectionToken<TaLanguageConfig[]>('TaLanguages', {
  factory: () => [
    { id: 'fr', name: 'Français' },
    { id: 'en', name: 'English' },
  ],
});

@Component({
  selector: 'ta-switch-language',
  templateUrl: './switch-language.component.html',
  styleUrl: './switch-language.component.scss',
  imports: [
    FlagIconComponent,
    FontIconComponent,
    ListContainerComponent,
    ListElementComponent,
    ListTagComponent,
    ListTitleComponent,
    NgClass,
    TaOverlayPanelComponent,
    TranslatePipe,
  ],
})
export class SwitchLanguageComponent {
  /** `compact` : rangée de codes de langue, sans drapeau ni panneau (pied de page). */
  mode = input<'inline' | 'dropdown' | 'modal' | 'compact'>('inline');

  private _translateService = inject(TaTranslationService);
  readonly languages = inject(TA_LANGUAGES);

  public readonly activeLanguage = signal(this._translateService.getLanguage());
  public readonly dropdownOpen = signal(false);
  public panelConfig: OverlayMenuConfig = { matchTriggerWidth: false };

  public toggleDropdown() {
    this.dropdownOpen.update(open => !open);
  }

  public changeLanguage(language: string) {
    if (this.activeLanguage() !== language) {
      this.activeLanguage.set(language);
      this.dropdownOpen.set(false);
      this._translateService.use(language);
    }
  }
}
