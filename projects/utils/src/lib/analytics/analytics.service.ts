import { DOCUMENT } from '@angular/common';
import { Injectable, InjectionToken, computed, inject, signal } from '@angular/core';

import type { PostHog } from 'posthog-js';

import { isNonNullable } from '../utils/array';
import { TA_ANALYTICS_CONFIG, analyticsInitConfig } from './analytics-config';
import { clearSensitiveNames } from './analytics-redaction';
import {
  TaAnalyticsConsentChoice,
  isInternalAnalyticsEmail,
  readAnalyticsInternalDevice,
  readStoredAnalyticsConsent,
  storeAnalyticsConsent,
  storeAnalyticsInternalDevice,
} from './analytics-storage';

export type TaAnalyticsProperties = Record<string, string | number | boolean | null | undefined>;

/** Télécharge PostHog à la demande (import dynamique) ; remplaçable dans les tests. */
export const TA_ANALYTICS_LOADER = new InjectionToken<() => Promise<PostHog>>('ta_analytics_loader', {
  factory: () => () => import('posthog-js').then(module => module.default),
});

/**
 * Mesure d'usage, enregistrement des sessions et remontée des erreurs (PostHog, région UE).
 *
 * Règles :
 *  - sans clé de projet (`provideAnalytics` absent ou `key` vide) tout est inerte et aucun
 *    bandeau ne s'affiche ;
 *  - sans consentement, la bibliothèque n'est même pas téléchargée (import dynamique) : rien
 *    n'est déposé sur l'appareil, rien ne part (`consentGrantedByDefault` : accord acquis, sans
 *    bandeau, pour les environnements de test) ;
 *  - suspendue (`suspend(true)` : on agit au nom d'un autre), rien n'est enregistré ;
 *  - sur un appareil de l'équipe (compte interne, `?ph_optout=1`), rien n'est chargé ni envoyé ;
 *  - les textes sensibles et les images sont masqués dans les enregistrements, les adresses
 *    partent sans paramètres.
 *
 * L'état voulu (identité, contexte, suspension) est mémorisé et appliqué dès que PostHog est chargé.
 */
@Injectable({ providedIn: 'root' })
export class TaAnalyticsService {
  private readonly _config = inject(TA_ANALYTICS_CONFIG, { optional: true });
  private readonly _document = inject(DOCUMENT);
  private readonly _loader = inject(TA_ANALYTICS_LOADER);

  private readonly _consentVersion = this._config?.consentVersion ?? 1;
  private readonly _consent = signal<TaAnalyticsConsentChoice | null>(
    readStoredAnalyticsConsent(this._consentVersion) ?? (this._config?.consentGrantedByDefault ? 'granted' : null)
  );
  private readonly _internalDevice = signal<boolean>(
    readAnalyticsInternalDevice(this._document.defaultView?.location?.search ?? '')
  );

  private _client: PostHog | null = null;
  private _loading: Promise<PostHog | null> | null = null;
  private _identity: { id: string; props?: TaAnalyticsProperties } | null = null;
  private _context: TaAnalyticsProperties = {};
  private _suspended = false;

  /** Choix courant : `null` tant que la personne n'a pas répondu au bandeau. */
  public readonly consent = this._consent.asReadonly();
  /** Cet appareil est exclu de la mesure. */
  public readonly internalDevice = this._internalDevice.asReadonly();
  /**
   * La mesure peut s'appliquer : une clé de projet est configurée et l'appareil n'est pas un
   * appareil de l'équipe. Sinon, ni bandeau ni réglage de confidentialité.
   */
  public readonly available = computed(() => !!this._config?.key && !this._internalDevice());
  /** Le bandeau attend une réponse. */
  public readonly consentPending = computed(() => this.available() && !isNonNullable(this._consent()));
  /** Les événements partent : consentement donné sur un appareil qui n'est pas exclu. */
  public readonly collecting = computed(() => this.available() && this._consent() === 'granted');

  /** Appelé par `provideAnalytics` au démarrage : charge PostHog si l'accord est déjà donné. */
  public start(): void {
    this._sync();
  }

  public setConsent(choice: TaAnalyticsConsentChoice): void {
    storeAnalyticsConsent(choice, this._consentVersion);
    this._consent.set(choice);
    this._sync();
  }

  public setInternalDevice(value: boolean): void {
    storeAnalyticsInternalDevice(value);
    this._internalDevice.set(value);
    this._sync();
  }

  /**
   * À la connexion : un compte de l'équipe (`internalAccountHashes`) rend l'appareil interne,
   * la mesure s'arrête aussitôt. Renvoie `true` si le compte est interne.
   */
  public async excludeInternalAccount(email: string | null | undefined): Promise<boolean> {
    if (!(await isInternalAnalyticsEmail(email, this._config?.internalAccountHashes ?? []))) {
      return false;
    }
    this.setInternalDevice(true);
    return true;
  }

  /** Identifie la personne (`user:<id>`). Mémorisé si PostHog n'est pas encore chargé. */
  public identify(id: string, props?: TaAnalyticsProperties): void {
    if (this._identity?.id === id) {
      return;
    }
    this._identity = { id, props };
    this._active()?.identify(id, props);
  }

  /** Contexte joint à tous les événements suivants (organisation courante, rôle…). */
  public setContext(props: TaAnalyticsProperties): void {
    this._context = { ...this._context, ...props };
    this._client?.register(props);
  }

  /** Événement métier. Inerte sans consentement. */
  public capture(event: string, props?: TaAnalyticsProperties): void {
    this._active()?.capture(event, props);
  }

  /** Déconnexion : la personne suivante sur cet appareil ne doit pas hériter de l'identité. */
  public reset(): void {
    this._identity = null;
    this._context = {};
    clearSensitiveNames();
    if (this._client) {
      this._client.reset();
      this._registerApp(this._client);
    }
  }

  /** On agit au nom d'un autre (impersonation) : rien n'est enregistré tant que cela dure. */
  public suspend(value: boolean): void {
    if (this._suspended === value) {
      return;
    }
    this._suspended = value;
    if (!this._client || !this.collecting()) {
      return;
    }
    if (value) {
      this._client.stopSessionRecording();
    } else {
      this._applyState();
    }
  }

  /** Erreur du navigateur, déjà dédoublonnée par l'appelant (`TaAnalyticsErrorHandler`). */
  public captureException(error: unknown, props?: TaAnalyticsProperties): void {
    try {
      this._active()?.captureException(error instanceof Error ? error : new Error(String(error)), props);
    } catch {
      // La remontée d'une erreur ne doit jamais en provoquer une autre.
    }
  }

  /** Lien vers l'enregistrement de la session en cours, à joindre à une demande de support. */
  public replayUrl(): string | undefined {
    try {
      return this._active()?.get_session_replay_url({ withTimestamp: true, timestampLookBack: 60 });
    } catch {
      return undefined;
    }
  }

  private _active(): PostHog | null {
    return this._client && !this._suspended && this.collecting() ? this._client : null;
  }

  private _sync(): void {
    if (!this._config?.key) {
      return;
    }
    if (this._internalDevice() || this._consent() === 'denied') {
      this._stop();
    } else if (this._consent() === 'granted') {
      this._resume();
    }
  }

  private _resume(): void {
    if (this._client) {
      this._client.opt_in_capturing();
      this._applyState();
      return;
    }
    void this._load();
  }

  /** Retrait du consentement : on coupe et on oublie l'identité sur cet appareil. */
  private _stop(): void {
    if (!this._client) {
      return;
    }
    this._client.stopSessionRecording();
    this._client.opt_out_capturing();
    this._client.reset();
  }

  private _load(): Promise<PostHog | null> {
    const config = this._config;
    if (!config) {
      return Promise.resolve(null);
    }
    this._loading ??= this._loader()
      .then(posthog => {
        posthog.init(
          config.key,
          analyticsInitConfig(config, () => this._suspended)
        );
        this._registerApp(posthog);
        this._client = posthog;
        // Le choix a pu changer pendant le téléchargement.
        if (this.collecting()) {
          this._applyState();
        } else {
          this._stop();
        }
        return posthog;
      })
      .catch(() => {
        // Bloqueur de publicité, hors ligne… : la mesure est perdue, l'application continue.
        this._loading = null;
        return null;
      });
    return this._loading;
  }

  private _registerApp(client: PostHog): void {
    client.register({
      app: this._config?.app ?? '',
      app_version: this._config?.appVersion ?? '',
      ...(this._config?.environment ? { environment: this._config.environment } : {}),
    });
  }

  private _applyState(): void {
    const client = this._client;
    if (!client) {
      return;
    }
    if (Object.keys(this._context).length) {
      client.register(this._context);
    }
    if (this._suspended) {
      client.stopSessionRecording();
      return;
    }
    if (this._identity) {
      client.identify(this._identity.id, this._identity.props);
    }
    client.startSessionRecording();
  }
}
