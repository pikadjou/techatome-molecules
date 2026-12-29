import {
  DestroyRef,
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { distinctUntilChanged, filter } from 'rxjs';

import {
  TA_BEFORE_LOGOUT,
  TaAnalyticsProperties,
  TaAnalyticsService,
  TaBeforeLogoutHook,
  isNonNullable,
} from '@ta/utils';

import { UserProfile } from './services/dto/user-profile';
import { TA_USER_SERVICE } from './services/user.service';

export interface ITaAnalyticsIdentityConfig<T extends UserProfile = UserProfile> {
  /** Propriétés de personne propres à l'application (rôle, langue…), en plus du nom et de l'e-mail. */
  properties?: (user: T) => TaAnalyticsProperties;
  /**
   * Identifiant de la personne ; défaut : `user:<id>`. À fournir quand un autre émetteur (l'API)
   * écrit dans le même projet : les deux doivent envoyer exactement la même valeur.
   */
  distinctId?: (user: T) => string;
  /** `false` : ni nom ni e-mail en propriétés de la personne. Défaut : `true`. */
  contact?: boolean;
}

/**
 * Relie le compte connecté à la mesure d'usage (`provideAnalytics`, @ta/utils) :
 *  - compte identifié par `user:<id>` (ou `distinctId`), avec son nom et son e-mail en propriétés
 *    de la personne (savoir qui a rencontré un problème), sauf `contact: false` ;
 *  - compte de l'équipe (`internalAccountHashes`) : l'appareil sort de la mesure, l'identité
 *    n'est jamais envoyée ;
 *  - déconnexion (`TA_BEFORE_LOGOUT`) : l'identité est oubliée sur l'appareil.
 *
 * Inerte sans clé de projet ; sans consentement, l'identité est mémorisée mais rien ne part.
 * À déclarer après `provideUser`.
 */
export function provideAnalyticsIdentity<T extends UserProfile = UserProfile>(
  config: ITaAnalyticsIdentityConfig<T> = {}
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideEnvironmentInitializer(() => {
      const analytics = inject(TaAnalyticsService);
      if (!analytics.available()) {
        return;
      }
      inject(TA_USER_SERVICE)
        .userProfile.get$()
        .pipe(
          filter(isNonNullable),
          distinctUntilChanged((previous, current) => previous.id === current.id),
          takeUntilDestroyed(inject(DestroyRef))
        )
        .subscribe(profile => {
          const user = profile as T;
          void analytics.excludeInternalAccount(user.email).then(internal => {
            if (internal) {
              return;
            }
            const contact =
              config.contact === false
                ? {}
                : {
                    email: user.email ?? null,
                    name: [user.firstname, user.lastname].filter(Boolean).join(' ') || null,
                  };
            analytics.identify(config.distinctId?.(user) ?? `user:${user.id}`, {
              ...contact,
              ...config.properties?.(user),
            });
          });
        });
    }),
    {
      provide: TA_BEFORE_LOGOUT,
      multi: true,
      useFactory: (): TaBeforeLogoutHook => {
        const analytics = inject(TaAnalyticsService);
        return () => analytics.reset();
      },
    },
  ]);
}
