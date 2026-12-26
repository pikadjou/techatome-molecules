/**
 * Generated bundle index. Do not edit.
 */
import { TranslateDirective, TranslateLoader, TranslatePipe, TranslateService } from "@ngx-translate/core";
import { BehaviorSubject, Observable, Subject } from "rxjs";
import * as i0 from "@angular/core";
import { InjectionToken, Provider } from "@angular/core";
import { TaBaseStrapiService } from "@ta/server";
export interface ITranslation {
  id: string;
  getTranslation(lang: string): Observable<object | null>;
}
export declare class TaTranslationRegistryService {
  registered: ITranslation[];
  newRegistrationSubscription$: Subject<unknown>;
  constructor();
  register(register: ITranslation): void;
  getTranslations(lang: string): Observable<object | null>[];
  static ɵfac: i0.ɵɵFactoryDeclaration<TaTranslationRegistryService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
/**
 * @deprecated
 */
export declare abstract class TaAbstractTranslationModule implements ITranslation {
  protected _registry: TaTranslationRegistryService;
  id: string;
  protected translation: BehaviorSubject<{
    [index: string]: any;
  }>;
  private _lang;
  constructor(id: string, lang: {
    en: object;
    fr: object;
    nl: object;
    es: object;
  });
  getTranslation(lang: string): BehaviorSubject<{
    [index: string]: any;
  }>;
  protected _addTranslation(obj: object): void;
}
export declare const TRANSLATION_CONFIG: InjectionToken<ITranslationConfig>;
export interface ITranslationConfig {
  default: string;
  supportedLanguages: string[];
}
export declare class TaTranslationService {
  translateService: TranslateService;
  private _registry;
  /** Langue active, à chaque changement (les applications n'importent pas ngx-translate). */
  readonly onLangChange$: Observable<string>;
  /** Fichiers de traduction (re)chargés sans changement de langue : `reloadLang()`. */
  readonly onTranslationChange$: Observable<string>;
  private readonly _config;
  constructor();
  init(): void;
  getLanguage(): string;
  get(key: string | string[], interpolateParams?: Object): Observable<any>;
  /** Traduction immédiate ; rend la clé tant que les fichiers ne sont pas chargés. */
  instant(key: string | string[], interpolateParams?: Object): string;
  /** Traduction qui suit les changements de langue. */
  stream(key: string | string[], interpolateParams?: Object): Observable<string>;
  use(lang: string): Observable<import("@ngx-translate/core").InterpolatableTranslationObject>;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaTranslationService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export declare abstract class TaLazyTranslationService extends TaBaseStrapiService implements ITranslation {
  get id(): string;
  private readonly _registry;
  private readonly _sourceConfig;
  private readonly _http;
  private _id;
  private _isApp;
  constructor(id: string, isApp?: boolean);
  static getInstance(): TaLazyTranslationService;
  getTranslation(lang: string): Observable<object | null>;
  private _getTranslationsFromFile;
  private _getTranslationsFromGraphQL;
}
export declare enum TranslationSourceType {
  GRAPHQL = "graphql",
  FILE = "file"
}
export interface ITranslationSourceConfig {
  type: TranslationSourceType;
  /**
   * Base path for file-based translations
   * Example: '/assets/i18n/' will look for files like '/assets/i18n/en.json'
   */
  filePath?: string;
}
export declare const TRANSLATION_SOURCE_CONFIG: InjectionToken<ITranslationSourceConfig>;
declare class TaTranslationLoader implements TranslateLoader {
  private _registry;
  constructor();
  getTranslation(lang: string): Observable<object>;
  private _merge;
  /**
   * Simple object check.
   * @param item Object
   */
  private _isObject;
  /**
   * Deep merge two objects.
   * @param target Object
   * @param ...sources objects
   */
  private _mergeDeep;
}
export declare function HttpLoaderFactory(): TaTranslationLoader;
export declare function initTranslation(service: TaTranslationService): () => void;
export interface IProvideTranslationConfig {
  default: string;
  supportedLanguages: string[];
  source?: ITranslationSourceConfig;
}
export declare const provideTranslation: (data: IProvideTranslationConfig) => Provider;
export { TranslateDirective, TranslatePipe };