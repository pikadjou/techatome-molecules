/**
 * Generated bundle index. Do not edit.
 */
import { OperatingSystem } from "@capacitor/device";
import { BehaviorSubject, Observable } from "rxjs";
import * as i0 from "@angular/core";
import { InjectionToken, Provider } from "@angular/core";
import { Position } from "@capacitor/geolocation";
import { GraphMutationBuilderPayload, GraphPayload, TaBaseService } from "@ta/server";
export declare class TaDeviceInfoService {
  deviceClasses$: Observable<string[]>;
  os$: Observable<OperatingSystem>;
  private _getInfo$;
  constructor();
  isMobileOs$(): Observable<boolean>;
  isWeb$(): Observable<boolean>;
  isMobileOs(os: OperatingSystem): os is "ios" | "android";
  private _getMobileClass;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaDeviceInfoService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export declare class TaDeviceNetworkService {
  isConnected$: BehaviorSubject<boolean>;
  private _delayToDisplayNewNotification;
  private _state;
  private _timeoutActive;
  constructor();
  observeNetworkStateChanges(): Promise<void>;
  private _getCurrentNetworkState;
  private _logNetworkStateChanged;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaDeviceNetworkService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export declare class TaDevicePositionService {
  private _currentPosition$;
  private _canAccessPosition$;
  get currentPosition(): Position | null;
  get canAccessPosition(): boolean;
  constructor();
  fetchCanAccessPosition(): void;
  fetchCurrentPosition(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaDevicePositionService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export declare const PWA_CONFIG_KEY = "config_pwa";
export interface IPwaConfig {
  active: boolean;
}
export declare class TaPwaService {
  private _config;
  isPWaCapability$: BehaviorSubject<boolean>;
  private _promptEvent;
  constructor(_config: IPwaConfig);
  isPWaCapability(): boolean;
  launchInstall(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaPwaService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export interface ITaWebPushConfig {
  /** `clientName` GraphQL de l'endpoint Web Push (le serveur par défaut de `provideServer`). */
  clientName: string;
}
/**
 * Branche le Web Push : transport GraphQL du contrat standard et désinscription de l'appareil
 * avant la déconnexion (`TA_BEFORE_LOGOUT`). Reste à l'application d'appeler
 * `TaWebPushService.refresh()` quand l'utilisateur est authentifié.
 */
export declare const provideWebPush: (config: ITaWebPushConfig) => Provider[];
/** Ce que le navigateur rend après `pushManager.subscribe`, tel que le serveur l'attend (base64url). */
export interface PushSubscriptionInput {
  endpoint: string;
  p256dh: string;
  auth: string;
  userAgent?: string | null;
}
export interface PushSubscriptionDto {
  id: string;
  lastSeenAt: string;
}
/** Code d'erreur du serveur quand aucune clé VAPID n'est configurée : la fonctionnalité se masque. */
export declare const WEB_PUSH_NOT_CONFIGURED = "WEB_PUSH_NOT_CONFIGURED";
/**
 * Le transport vers le serveur. `provideWebPush` fournit l'implémentation GraphQL ;
 * une application REST remplace ce jeton sans toucher au service.
 */
export interface ITaWebPushApi {
  /** Clé publique VAPID (base64url). Erreur `WEB_PUSH_NOT_CONFIGURED` si le serveur n'en a pas. */
  fetchPublicKey$(): Observable<string>;
  /** Upsert idempotent par `endpoint` ; réattribue l'appareil à l'utilisateur courant. */
  register$(input: PushSubscriptionInput): Observable<PushSubscriptionDto>;
  /** `false`, jamais une erreur, si rien n'a été supprimé. */
  unregister$(endpoint: string): Observable<boolean>;
}
export declare const TA_WEB_PUSH_API: InjectionToken<ITaWebPushApi>;
/** `clientName` GraphQL sous lequel l'implémentation par défaut enregistre son endpoint. */
export declare const WEB_PUSH_CLIENT_NAME: InjectionToken<string>;
/** Messages que le service worker partagé (`ta-push-sw.js`) envoie aux fenêtres ouvertes. */
export declare const TA_PUSH_MESSAGE: {
  readonly navigate: "ta-push:navigate";
  readonly received: "ta-push:received";
};
/** Implémentation GraphQL du contrat Web Push (`webPushPublicKey`, `registerPushSubscription`, `unregisterPushSubscription`). */
export declare class TaWebPushGraphApi extends TaBaseService implements ITaWebPushApi {
  private readonly _clientName;
  constructor();
  fetchPublicKey$(): Observable<string>;
  register$(input: PushSubscriptionInput): Observable<PushSubscriptionDto>;
  unregister$(endpoint: string): Observable<boolean>;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaWebPushGraphApi, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
/**
 * Le service worker n'a ni `localStorage` ni jeton : la page lui laisse la langue de
 * l'utilisateur dans IndexedDB. Même base, même magasin et même clé que `ta-push-sw.js`.
 */
export declare const WEB_PUSH_DB = "ta-web-push";
export declare const WEB_PUSH_STORE = "settings";
export declare const WEB_PUSH_LANGUAGE_KEY = "lang";
export declare function writePushLanguage(lang: string | null | undefined): Promise<void>;
export declare function webPushPublicKey(): GraphPayload;
export declare function registerPushSubscription(input: PushSubscriptionInput): GraphMutationBuilderPayload;
export declare function unregisterPushSubscription(endpoint: string): GraphMutationBuilderPayload;
export type WebPushPermission = NotificationPermission | 'unsupported';
/** Au-delà, le service worker ne s'installera plus : on rend la main plutôt que de figer le bouton. */
export declare const WEB_PUSH_REGISTRATION_TIMEOUT_MS = 10000;
/**
 * L'abonnement Web Push de cet appareil : état lisible en signaux, activation sur geste,
 * réenregistrement à chaque démarrage connecté, désinscription avant la déconnexion.
 *
 * Le transport vers le serveur est `TA_WEB_PUSH_API` (voir `provideWebPush`). L'application
 * appelle `refresh()` quand l'utilisateur est authentifié : ce service ne connaît pas `@ta/user`.
 * `enable()` et `refresh()` s'enchaînent toujours l'un après l'autre : deux souscriptions
 * concurrentes laisseraient un endpoint mort côté serveur.
 */
export declare class TaWebPushService {
  private readonly _api;
  private readonly _translation;
  readonly isSupported: boolean;
  readonly isIos: boolean;
  readonly isStandalone: boolean;
  /** Permission du navigateur, `unsupported` quand l'API manque (iOS hors PWA, vieux navigateur). */
  readonly permission: import("@angular/core").WritableSignal<WebPushPermission>;
  /** Un abonnement existe côté navigateur et a été enregistré (ou retrouvé) pendant cette session. */
  readonly isSubscribed: import("@angular/core").WritableSignal<boolean>;
  /** `false` dès que le serveur répond `WEB_PUSH_NOT_CONFIGURED` : la fonctionnalité se masque. */
  readonly isConfigured: import("@angular/core").WritableSignal<boolean>;
  private readonly _messages$;
  /** Un push vient d'être affiché par le service worker : la page peut rafraîchir ses listes. */
  readonly received$: Observable<{
    notificationId: string | null;
  }>;
  /** Clic sur une notification alors qu'une fenêtre est ouverte : URL absolue à ouvrir dans la SPA. */
  readonly navigate$: Observable<string>;
  /** La clé VAPID, demandée une seule fois par session (la promesse est mémorisée, pas son résultat). */
  private _publicKey$;
  /** File des opérations d'abonnement : la suivante attend la fin de la précédente. */
  private _pending;
  constructor();
  /**
   * Bouton « Activer sur cet appareil » : à appeler dans le gestionnaire du clic, Safari refuse la
   * demande de permission hors geste utilisateur.
   */
  enable(): Promise<WebPushPermission>;
  /**
   * À chaque démarrage et à chaque connexion : charge la clé VAPID, re-souscrit si l'abonnement a été
   * perdu ou créé avec une autre clé (permission déjà accordée, aucun geste requis), réenregistre.
   */
  refresh(): Promise<void>;
  /**
   * Avant la déconnexion : retire la ligne serveur de cet appareil. L'abonnement navigateur reste,
   * le prochain compte connecté réenregistrera le même endpoint.
   */
  unregisterCurrentDevice(): Promise<void>;
  /**
   * Le service worker actif. `ready` ne se résout jamais quand aucun worker ne s'installe
   * (script en 404, mode développement) : on borne l'attente. Protégé pour être remplacé en test.
   */
  protected _getRegistration(): Promise<ServiceWorkerRegistration>;
  /** Le service worker s'il est déjà enregistré, sans attendre (la déconnexion ne doit pas bloquer). */
  protected _getExistingRegistration(): Promise<ServiceWorkerRegistration | undefined>;
  private _queue;
  /** Abonnement valide pour la clé courante (réutilisé, renouvelé ou créé), puis enregistré côté serveur. */
  private _subscribeAndRegister;
  private _ensureSubscription;
  private _syncSubscriptionState;
  private _ensurePublicKey;
  private _isNotConfigured;
  private _register;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaWebPushService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
/** Fonctions pures du Web Push : détection de la plateforme et manipulation de la clé VAPID. */
export declare function isWebPushSupported(): boolean;
/** PWA lancée depuis l'écran d'accueil (seul mode où iOS expose `PushManager`). */
export declare function isStandaloneDisplay(): boolean;
export declare function isIosDevice(userAgent?: string): boolean;
/** Clé publique VAPID (base64url) → octets attendus par `pushManager.subscribe`. */
export declare function urlBase64ToUint8Array(base64Url: string): Uint8Array<ArrayBuffer>;
/**
 * L'abonnement courant a-t-il été créé avec cette clé ? Quand le navigateur n'expose pas la clé
 * (`applicationServerKey` nul), on la suppose identique : re-souscrire sans raison coûterait l'abonnement.
 */
export declare function sameApplicationServerKey(current: ArrayBuffer | null | undefined, vapidPublicKey: string): boolean;
/** Rejette après `ms` si la promesse n'a pas répondu (ex. `serviceWorker.ready` sans worker actif). */
export declare function withTimeout<T>(promise: Promise<T>, ms: number, message: string): Promise<T>;
export declare const providePwa: (data: IPwaConfig) => Provider;