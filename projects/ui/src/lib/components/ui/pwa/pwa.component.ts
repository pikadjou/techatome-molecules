import { Component, inject, output, signal } from '@angular/core';

import { TranslateModule } from '@ngx-translate/core';
import { LocalStorage } from 'storage-manager-js';

import { TaPwaService } from '@ta/capacitor';
import { TaBaseComponent } from '@ta/utils';

import { TaTranslationUI } from '../../../translation.service';
import { ButtonComponent } from '../button/button.component';
import { LinkComponent } from '../link/link.component';
import { LogoComponent } from '../logo/logo.component';
import { TitleComponent } from '../title/title.component';
import { ToastComponent } from '../toast/toast.component';

/** « Ne plus afficher » : le navigateur ne propose plus jamais l'installation. */
const NEVER_ASK_KEY = 'askForPwaAbility';
/** « Annuler » : l'invitation se tait jusqu'à cette date (horodatage en millisecondes). */
const SNOOZED_UNTIL_KEY = 'askForPwaAbilityAfter';
/** Durée du silence après « Annuler ». */
const SNOOZE_MS = 30 * 24 * 60 * 60 * 1000;

@Component({
  selector: 'ta-pwa',
  templateUrl: './pwa.component.html',
  styleUrl: './pwa.component.scss',
  imports: [TranslateModule, LinkComponent, TitleComponent, ButtonComponent, LogoComponent, ToastComponent],
})
export class PwaComponent extends TaBaseComponent {
  askClose = output<void>();

  public readonly isShowed = signal(false);

  private _pwa = inject(TaPwaService);

  constructor() {
    super();
    TaTranslationUI.getInstance();
    this._registerSubscription(
      this._pwa.isPWaCapability$.subscribe(capability => this.isShowed.set(capability && this._canAsk()))
    );
  }

  /** L'invitation reviendrait à chaque rechargement, donc à chaque connexion : elle se tait un mois. */
  public onNoClick(): void {
    LocalStorage.set(SNOOZED_UNTIL_KEY, String(Date.now() + SNOOZE_MS));
    this.isShowed.set(false);
  }
  public onYesClick(): void {
    this._pwa.launchInstall();
    this.isShowed.set(false);
  }
  public dontAsk() {
    LocalStorage.set(NEVER_ASK_KEY, 'false');
    this.isShowed.set(false);
  }

  private _canAsk(): boolean {
    if (LocalStorage.get(NEVER_ASK_KEY)) {
      return false;
    }
    const snoozedUntil = Number(LocalStorage.get(SNOOZED_UNTIL_KEY));
    return !(Number.isFinite(snoozedUntil) && snoozedUntil > Date.now());
  }
}
