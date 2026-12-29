import { DOCUMENT } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';

import { TranslateModule } from '@ngx-translate/core';

import { TaAnalyticsService, TaBaseComponent } from '@ta/utils';

import { TaTranslationUI } from '../../../translation.service';
import { LinkComponent } from '../link/link.component';
import { ToggleCardComponent } from '../toggle-card/toggle-card.component';

/**
 * Interrupteur « mesure d'usage » des réglages : permet de revenir sur le choix du bandeau
 * (`ta-analytics-consent-banner`). Ne rend rien quand la mesure n'est pas configurée ou que
 * l'appareil en est exclu.
 */
@Component({
  selector: 'ta-analytics-consent-setting',
  templateUrl: './analytics-consent-setting.component.html',
  imports: [TranslateModule, LinkComponent, ToggleCardComponent],
})
export class AnalyticsConsentSettingComponent extends TaBaseComponent {
  /** Politique de confidentialité ; sans elle, pas de lien « En savoir plus ». */
  privacyUrl = input<string | null>(null);

  public readonly analytics = inject(TaAnalyticsService);
  public readonly granted = computed(() => this.analytics.consent() === 'granted');

  private readonly _document = inject(DOCUMENT);

  constructor() {
    super();
    TaTranslationUI.getInstance();
  }

  public onToggle(value: boolean): void {
    this.analytics.setConsent(value ? 'granted' : 'denied');
  }

  public openPrivacy(): void {
    const url = this.privacyUrl();
    if (url) {
      this._document.defaultView?.open(url, '_blank', 'noopener,noreferrer');
    }
  }
}
