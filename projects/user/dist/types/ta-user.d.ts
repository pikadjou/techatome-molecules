/**
 * Generated bundle index. Do not edit.
 */
import { ActivatedRouteSnapshot, RouterStateSnapshot } from "@angular/router";
import { BehaviorSubject, Observable, Subject } from "rxjs";
import * as i0 from "@angular/core";
import { EnvironmentProviders, InjectionToken, OnInit, Provider } from "@angular/core";
import { GraphQueryInput, GraphQueryPayload, GraphSchema, HandleSimpleRequest, MappingApiType, TaBaseService } from "@ta/server";
import { Menu, MenuIcon } from "@ta/menu";
import { TaSizes } from "@ta/styles";
import { OverlayMenuConfig, UserLogoData } from "@ta/ui";
import { TaAbstractComponent, TaAnalyticsProperties, TaBaseComponent } from "@ta/utils";
import { TaIconType } from "@ta/icons";
import { AuthConfig } from "@auth0/auth0-angular";
export type Level = "authenticated" | "unauthenticated" | "authorize" | "administrator";
export type GuardInfo = {
  guards?: string[];
  roles?: string[];
  features?: string[];
};
export declare class TaPermissionsService {
  private _updated$;
  private _isFill;
  features: string[];
  guards: string[];
  roles: string[];
  isAuthenticated: boolean;
  updated$: Observable<number>;
  get received(): boolean;
  constructor();
  set(info: GuardInfo | null, isAuthenticated: boolean): void;
  setGuard(info: GuardInfo | null): void;
  setSilentAuthenticated(isAuthenticated: boolean): void;
  setAuthenticated(isAuthenticated: boolean): void;
  hasRole$(role: string): Observable<boolean>;
  hasRole(role: string): boolean;
  canDirectAccess(feature: string, level: Level): boolean;
  canAccess$(feature: string, level: Level): Observable<boolean>;
  private _canYouUpdate;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaPermissionsService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export declare class AuthGuard {
  readonly _permissionsService: TaPermissionsService;
  private _router;
  canActivate(next: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> | boolean;
  setRedirect(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<AuthGuard, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export interface FeatureRouteData {
  feature: string;
  level: Level;
}
export declare class FeatureGuard {
  readonly _permissionsService: TaPermissionsService;
  private _router;
  canActivate(route: ActivatedRouteSnapshot): Observable<boolean> | boolean;
  setRedirect(): void;
  private _isValidPermission;
  static ɵfac: i0.ɵɵFactoryDeclaration<FeatureGuard, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export interface RoleRouteData {
  role: string;
}
export declare class RoleGuard {
  readonly _permissionsService: TaPermissionsService;
  private _router;
  canActivate(route: ActivatedRouteSnapshot): Observable<boolean> | boolean;
  setRedirect(): void;
  private _isValidPermission;
  static ɵfac: i0.ɵɵFactoryDeclaration<RoleGuard, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export interface UserProfile {
  id: string;
  firstname: string;
  lastname: string;
  email: string;
  picture: string;
  dateOfBirth: string;
}
export declare const userProfileBrutProps: (keyof UserProfile)[];
export declare const userProfileProps: GraphSchema<UserProfile>;
export declare const TA_USER_SERVICE: InjectionToken<TaUserService<UserProfile>>;
export declare class TaUserService<T = UserProfile> extends TaBaseService {
  userProfile: HandleSimpleRequest<T>;
  constructor();
  fetchUserProfile$(props?: string): import("rxjs").Observable<T & {}>;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaUserService<any>, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export declare const TA_AUTH_TOKEN: InjectionToken<TaAuthService>;
export declare abstract class TaAuthService extends TaBaseService {
  readonly _permissionsService: TaPermissionsService;
  isAuthenticated$: Observable<boolean>;
  user$: BehaviorSubject<unknown>;
  readonly isLoading$: Subject<boolean>;
  abstract get userProfile$(): Observable<UserProfile | null>;
  abstract changePassword$(): Observable<string>;
  abstract fetchUserProfile$(): Observable<UserProfile>;
  abstract load(): void;
  abstract login(): void;
  abstract signin(): void;
  abstract logout(): Promise<null>;
  constructor(apiRoutes?: MappingApiType);
  static ɵfac: i0.ɵɵFactoryDeclaration<TaAuthService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export declare function userInfo({ props }: GraphQueryInput): GraphQueryPayload;
export declare class LoginCardComponent {
  private _authService;
  constructor();
  login(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<LoginCardComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LoginCardComponent, "ta-login-card", never, {}, {}, never, never, true, never>;
}
export declare class LoginRedirectComponent {
  private _authService;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<LoginRedirectComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LoginRedirectComponent, "ta-login-redirect", never, {}, {}, never, never, true, never>;
}
export declare class SignRedirectComponent {
  private _authService;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<SignRedirectComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SignRedirectComponent, "ta-signin-redirect", never, {}, {}, never, never, true, never>;
}
export declare class MyAccountComponent extends TaBaseComponent implements OnInit {
  profileMenu: import("@angular/core").InputSignal<Menu<import("@ta/menu").MenuBase> | null>;
  appVersion: import("@angular/core").InputSignal<string | null>;
  isEditable: import("@angular/core").InputSignal<boolean>;
  navigateEvent: import("@angular/core").OutputEmitterRef<void>;
  navigateEditEvent: import("@angular/core").OutputEmitterRef<void>;
  private _userService;
  private _authService;
  disconnectionMenu: import("@angular/core").WritableSignal<Menu<import("@ta/menu").MenuBase> | null>;
  userLogo$: import("@angular/core").WritableSignal<Observable<{
    user: UserLogoData;
    size?: TaSizes;
  } | null>>;
  constructor();
  readonly profile$: import("@angular/core").Signal<Observable<{
    title: {
      second: string | undefined;
    };
    email: string;
  }>>;
  ngOnInit(): void;
  navigateToProfile(): void;
  disconnect(): void;
  getDisconnectionMenu(): Menu<MenuIcon>;
  navigateToEditProfile(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<MyAccountComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MyAccountComponent, "ta-my-account", never, {
    "profileMenu": {
      "alias": "profileMenu";
      "required": false;
      "isSignal": true;
    };
    "appVersion": {
      "alias": "appVersion";
      "required": false;
      "isSignal": true;
    };
    "isEditable": {
      "alias": "isEditable";
      "required": false;
      "isSignal": true;
    };
  }, {
    "navigateEvent": "navigateEvent";
    "navigateEditEvent": "navigateEditEvent";
  }, never, ["[accountHighlight]"], true, never>;
}
export declare class GuardComponent extends TaAbstractComponent {
  level: import("@angular/core").InputSignal<Level | undefined>;
  feature: import("@angular/core").InputSignal<string | undefined>;
  role: import("@angular/core").InputSignal<string | undefined>;
  canDisplayErrorMessage: import("@angular/core").InputSignal<boolean>;
  /** Affiche le contenu avec un overlay de connexion au lieu de le masquer */
  preview: import("@angular/core").InputSignal<boolean>;
  private readonly _permissionsService;
  get noAccessIcon(): TaIconType;
  constructor();
  isGuardValid$(): import("rxjs").Observable<boolean>;
  goToLogin(): void;
  goToRegister(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<GuardComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<GuardComponent, "ta-guard", never, {
    "level": {
      "alias": "level";
      "required": false;
      "isSignal": true;
    };
    "feature": {
      "alias": "feature";
      "required": false;
      "isSignal": true;
    };
    "role": {
      "alias": "role";
      "required": false;
      "isSignal": true;
    };
    "canDisplayErrorMessage": {
      "alias": "canDisplayErrorMessage";
      "required": false;
      "isSignal": true;
    };
    "preview": {
      "alias": "preview";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, ["*"], true, never>;
}
export type TaLanguageConfig = {
  id: string;
  name: string;
};
export declare const TA_LANGUAGES: InjectionToken<TaLanguageConfig[]>;
export declare class SwitchLanguageComponent {
  /** `compact` : rangée de codes de langue, sans drapeau ni panneau (pied de page). */
  mode: import("@angular/core").InputSignal<"inline" | "dropdown" | "modal" | "compact">;
  private _translateService;
  readonly languages: TaLanguageConfig[];
  readonly activeLanguage: import("@angular/core").WritableSignal<string>;
  readonly dropdownOpen: import("@angular/core").WritableSignal<boolean>;
  panelConfig: OverlayMenuConfig;
  toggleDropdown(): void;
  changeLanguage(language: string): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<SwitchLanguageComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SwitchLanguageComponent, "ta-switch-language", never, {
    "mode": {
      "alias": "mode";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class SwitchLanguageCtaComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SwitchLanguageCtaComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SwitchLanguageCtaComponent, "ta-switch-language-cta", never, {}, {}, never, never, true, never>;
}
export declare const provideUser: (data: {
  service: typeof TaUserService;
}) => Provider;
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
export declare function provideAnalyticsIdentity<T extends UserProfile = UserProfile>(config?: ITaAnalyticsIdentityConfig<T>): EnvironmentProviders;
export interface TaAuth0Environment extends AuthConfig {}
export declare const provideAuth0: (data: {
  config: TaAuth0Environment;
}) => Provider;