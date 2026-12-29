import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import {
  EnvironmentProviders,
  ErrorHandler,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';

import { tap } from 'rxjs';

import { ITaAnalyticsConfig, TA_ANALYTICS_CONFIG } from './analytics-config';
import { TaAnalyticsErrorHandler } from './analytics-error-handler';
import { collectSensitiveNames } from './analytics-redaction';
import { TaAnalyticsService } from './analytics.service';

/**
 * À déclarer dans `app.config.ts`. Sans clé (`key` vide) tout reste inerte. Charge PostHog au
 * démarrage si l'accord est déjà donné ; le bandeau (`ta-analytics-consent-banner`, @ta/ui) et
 * l'interrupteur des réglages (`ta-analytics-consent-setting`) font le reste.
 */
export function provideAnalytics(config: ITaAnalyticsConfig): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: TA_ANALYTICS_CONFIG, useValue: config },
    { provide: ErrorHandler, useClass: TaAnalyticsErrorHandler },
    provideEnvironmentInitializer(() => inject(TaAnalyticsService).start()),
  ]);
}

/**
 * À déclarer dans `provideHttpClient(withInterceptors([...]))` : apprend les noms de famille des
 * réponses de l'API pour les masquer dans les enregistrements, seulement quand la mesure est
 * acceptée (sinon rien n'est retenu).
 */
export const taAnalyticsRedactionInterceptor: HttpInterceptorFn = (req, next) => {
  const analytics = inject(TaAnalyticsService);
  return next(req).pipe(
    tap(event => {
      if (!(event instanceof HttpResponse) || !event.body || typeof event.body !== 'object') {
        return;
      }
      if (!analytics.collecting()) {
        return;
      }
      try {
        collectSensitiveNames(event.body);
      } catch {
        // Le masquage ne doit jamais casser une requête.
      }
    })
  );
};
