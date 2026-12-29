import { DOCUMENT } from '@angular/common';
import { Component, inject, input } from '@angular/core';

import { TranslateModule } from '@ngx-translate/core';

import { TaAnalyticsConsentChoice, TaAnalyticsService, TaBaseComponent } from '@ta/utils';

import { TaTranslationUI } from '../../../translation.service';
import { ButtonComponent } from '../button/button.component';
import { LinkComponent } from '../link/link.component';
import { TitleComponent } from '../title/title.component';
import { ToastComponent } from '../toast/toast.component';

/**
 * Bandeau de consentement à la mesure d'usage (`provideAnalytics`, @ta/utils). Affiché tant que
 * la personne n'a pas répondu, et seulement si une clé de projet est configurée. Accepter et
 * refuser ont le même poids ; l'application fonctionne pareil dans les deux cas. Le choix se
 * change ensuite dans les réglages (`ta-analytics-consent-setting`).
 */
@Component({
  selector: 'ta-analytics-consent-banner',
  templateUrl: './analytics-consent-banner.component.html',
  styleUrl: './analytics-consent-banner.component.scss',
  imports: [TranslateModule, ButtonComponent, LinkComponent, TitleComponent, ToastComponent],
})
export class AnalyticsConsentBannerComponent extends TaBaseComponent {
  /** Clé de traduction du texte : à remplacer si l'application collecte autre chose que le socle. */
  message = input<string>('ui.analytics.message');
  /** Politique de confidentialité ; sans elle, pas de lien « En savoir plus ». */
  privacyUrl = input<string | null>(null);

  public readonly analytics = inject(TaAnalyticsService);

  private readonly _document = inject(DOCUMENT);

  constructor() {
    super();
    TaTranslationUI.getInstance();
  }

  public choose(choice: TaAnalyticsConsentChoice): void {
    this.analytics.setConsent(choice);
  }

  public openPrivacy(): void {
    const url = this.privacyUrl();
    if (url) {
      this._document.defaultView?.open(url, '_blank', 'noopener,noreferrer');
    }
  }
}
