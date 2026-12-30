/**
 * Generated bundle index. Do not edit.
 */
import * as i0 from "@angular/core";
import { EnvironmentProviders, ErrorHandler, InjectionToken, OnDestroy, PipeTransform, SimpleChanges } from "@angular/core";
import { DomSanitizer, SafeHtml, SafeResourceUrl, SafeScript, SafeStyle, SafeUrl } from "@angular/platform-browser";
import { Location } from "@angular/common";
import { ActivatedRoute, Router } from "@angular/router";
import { BehaviorSubject, Observable, Subscription } from "rxjs";
import { TaIconType } from "@ta/icons";
import { BreakpointObserver } from "@angular/cdk/layout";
import { addDays } from "date-fns";
import { CameraSource } from "@capacitor/camera";
import { CaptureResult, PostHog, PostHogConfig } from "posthog-js";
import { HttpInterceptorFn } from "@angular/common/http";
export declare class DndDirective {
  fileOver: boolean;
  fileDropped: import("@angular/core").OutputEmitterRef<FileList>;
  onDragOver(event: DragEvent): void;
  onDragLeave(event: DragEvent): void;
  onDrop(event: DragEvent): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<DndDirective, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<DndDirective, "[appDnd]", never, {}, {
    "fileDropped": "fileDropped";
  }, never, never, true, never>;
}
export declare class StopPropagationDirective {
  stopPropagationActivation: import("@angular/core").InputSignal<boolean>;
  onClick(event: any): boolean;
  static ɵfac: i0.ɵɵFactoryDeclaration<StopPropagationDirective, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<StopPropagationDirective, "[appStopPropagation]", never, {
    "stopPropagationActivation": {
      "alias": "stopPropagationActivation";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class TypedTemplateDirective<TypeToken> {
  typedTemplate: import("@angular/core").InputSignal<TypeToken>;
  private readonly _contentTemplate;
  static ngTemplateContextGuard<TypeToken>(dir: TypedTemplateDirective<TypeToken>, ctx: unknown): ctx is TypeToken;
  static ɵfac: i0.ɵɵFactoryDeclaration<TypedTemplateDirective<any>, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<TypedTemplateDirective<any>, "ng-template[typedTemplate]", never, {
    "typedTemplate": {
      "alias": "typedTemplate";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
interface LetContext<T> {
  ngLet: T;
  $implicit: T;
}
export declare class LetDirective<T> {
  private _context;
  private _hasView;
  ngLet: import("@angular/core").InputSignal<T | undefined>;
  private readonly _viewContainer;
  private readonly _templateRef;
  constructor();
  /** @internal */
  static ngLetUseIfTypeGuard: void;
  /**
   * Assert the correct type of the expression bound to the `NgLet` input within the template.
   *
   * The presence of this static field is a signal to the Ivy template type check compiler that
   * when the `NgLet` structural directive renders its template, the type of the expression bound
   * to `NgLet` should be narrowed in some way. For `NgLet`, the binding expression itself is used to
   * narrow its type, which allows the strictNullChecks feature of TypeScript to work with `NgLet`.
   */
  static ngTemplateGuard_ngLet: "binding";
  /**
   * Asserts the correct type of the context for the template that `NgLet` will render.
   *
   * The presence of this method is a signal to the Ivy template type-check compiler that the
   * `NgLet` structural directive renders its template with a specific context type.
   */
  static ngTemplateContextGuard<T>(dir: LetDirective<T>, ctx: any): ctx is LetContext<Exclude<T, false | 0 | "" | null | undefined>>;
  static ɵfac: i0.ɵɵFactoryDeclaration<LetDirective<any>, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<LetDirective<any>, "[ngLet]", never, {
    "ngLet": {
      "alias": "ngLet";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class OnRenderDirective {
  onRender: import("@angular/core").InputSignal<boolean>;
  rendered: import("@angular/core").OutputEmitterRef<void>;
  ngOnChanges(changes: SimpleChanges): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<OnRenderDirective, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<OnRenderDirective, "[TaOnRender]", never, {
    "onRender": {
      "alias": "onRender";
      "required": true;
      "isSignal": true;
    };
  }, {
    "rendered": "rendered";
  }, never, never, true, never>;
}
export declare class TaTestIdDirective {
  readonly taTestId: import("@angular/core").InputSignal<string>;
  get attr(): string;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaTestIdDirective, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<TaTestIdDirective, "[taTestId]", never, {
    "taTestId": {
      "alias": "taTestId";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class FileSizePipe implements PipeTransform {
  transform(sizeInBytes: number | null, longForm?: boolean): string;
  static ɵfac: i0.ɵɵFactoryDeclaration<FileSizePipe, never>;
  static ɵpipe: i0.ɵɵPipeDeclaration<FileSizePipe, "fileSize", true>;
}
export declare class JoinPipe implements PipeTransform {
  transform(input: Array<any>, sep?: string): string;
  static ɵfac: i0.ɵɵFactoryDeclaration<JoinPipe, never>;
  static ɵpipe: i0.ɵɵPipeDeclaration<JoinPipe, "join", true>;
}
export declare class PluralTranslatePipe implements PipeTransform {
  transform(key: string, number: number): string;
  static ɵfac: i0.ɵɵFactoryDeclaration<PluralTranslatePipe, never>;
  static ɵpipe: i0.ɵɵPipeDeclaration<PluralTranslatePipe, "pluralTranslate", true>;
}
export declare class SafePipe implements PipeTransform {
  protected readonly sanitizer: DomSanitizer;
  transform(value: any, type: string): SafeHtml | SafeStyle | SafeScript | SafeUrl | SafeResourceUrl;
  static ɵfac: i0.ɵɵFactoryDeclaration<SafePipe, never>;
  static ɵpipe: i0.ɵɵPipeDeclaration<SafePipe, "safe", true>;
}
export declare enum EFileExtension {
  Unknown = 0,
  PDF = 1,
  Excel = 2,
  Word = 3,
  Image = 4
}
export type FileType = "Unknown" | "Document" | "Image";
export interface FileData<T = any> {
  id: number;
  url: string;
  thumbnailUrl?: string;
  type: FileType;
  fileExtension?: EFileExtension;
  name?: string;
  fileMetaData?: T;
  isLoading?: boolean;
  isSelected?: boolean;
}
export interface FileStructure {
  file: File | null;
  localUrl: string | null;
}
export declare class TemporaryFile {
  files: FileData[];
  constructor();
  addFiles(files: FileStructure[]): void;
  removeFiles(files: FileStructure[]): void;
  removeAll(): void;
  private _convertToFileData;
}
export declare enum Civility {
  Unknown = 0,
  Sir = 1,
  Madame = 2,
  Dear = 3
}
export type RecursivePartial<T> = { [P in keyof T]?: any; };
export type MessageLevel = "danger" | "info" | "warning" | "success";
export declare enum Culture {
  Unknown = 0,
  FR_FR = 10,
  FR_BE = 11,
  NL_NL = 20,
  EN_EN = 30,
  ES_ES = 40
}
export declare const Breakpoints: {
  XSmall: string;
  Small: string;
  Medium: string;
  Large: string;
  XLarge: string;
  XXLarge: string;
  Handset: string;
  Tablet: string;
  Web: string;
  HandsetPortrait: string;
  TabletPortrait: string;
  WebPortrait: string;
  HandsetLandscape: string;
  TabletLandscape: string;
  WebLandscape: string;
};
export declare class BreakpointDetection {
  breakpointObserver: BreakpointObserver;
  isLessThanXS: boolean;
  isLessThanSM: boolean;
  isLessThanMD: boolean;
  isLessThanLG: boolean;
  isMoreThanXS: boolean;
  isMoreThanSM: boolean;
  isMoreThanMD: boolean;
  isMoreThanLG: boolean;
  isLessThanXS$: import("rxjs").Observable<boolean>;
  isLessThanSM$: import("rxjs").Observable<boolean>;
  isLessThanMD$: import("rxjs").Observable<boolean>;
  isLessThanLG$: import("rxjs").Observable<boolean>;
  isMoreThanXS$: import("rxjs").Observable<boolean>;
  isMoreThanSM$: import("rxjs").Observable<boolean>;
  isMoreThanMD$: import("rxjs").Observable<boolean>;
  isMoreThanLG$: import("rxjs").Observable<boolean>;
  isMobile: boolean;
  isMobile$: import("rxjs").Observable<boolean>;
  isTablette: boolean;
  isTablette$: import("rxjs").Observable<boolean>;
  isDesktop: boolean;
  isDesktop$: import("rxjs").Observable<boolean>;
  constructor();
  private _isMatched$;
  private _isMatched;
  static ɵfac: i0.ɵɵFactoryDeclaration<BreakpointDetection, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export type RequeststateErrorType = {
  status: number;
  message: string;
};
export declare class RequestState {
  loading: import("@angular/core").WritableSignal<boolean>;
  readonly error: import("@angular/core").WritableSignal<RequeststateErrorType>;
  readonly alreadyAsked: import("@angular/core").WritableSignal<boolean>;
  isLoading(): boolean;
  getErrorStatus(): number;
  getErrorMessage(): string;
  clean(): void;
  asked(): void;
  completed(): void;
  resetError(): void;
  onError(status: number, message: string): void;
}
export declare class SubscriberHandler {
  protected _subscriptionList: Subscription[];
  constructor();
  destroy(): void;
  registerSubscription(subscription: Subscription): void;
}
export declare abstract class TaAbstractComponent implements OnDestroy {
  breakpoints: BreakpointDetection;
  requestState: RequestState;
  icon: typeof TaIconType;
  get isMobile(): boolean;
  get isDesktop(): boolean;
  protected _subscriberHandler: SubscriberHandler;
  protected _route: ActivatedRoute;
  protected _router: Router;
  protected _location: Location;
  constructor();
  ngOnDestroy(): void;
  protected _registerSubscription(subscription: Subscription): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaAbstractComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaAbstractComponent, "ng-component", never, {}, {}, never, never, true, never>;
}
export declare abstract class TaBaseComponent extends TaAbstractComponent implements OnDestroy {
  constructor();
  trackById(_: any, item: {
    id: number | string;
  }): string | number;
  trackByKey(_: any, item: {
    key: string;
  }): string;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaBaseComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaBaseComponent, "ng-component", never, {}, {}, never, never, true, never>;
}
export declare abstract class TaBasePage extends TaAbstractComponent {
  constructor();
  protected _getPathParams<T extends object>(data: T): Observable<T>;
  protected _getQueryParams<T extends object>(data: T): Observable<T>;
  private _filterParams;
  private _getParamsTyped;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaBasePage, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaBasePage, "ng-component", never, {}, {}, never, never, true, never>;
}
/** État partagé entre un parent et une modale : entrée `T` poussée à l'ouverture, résultat `U` rendu à la fermeture. */
export declare class ModalState<T, U> {
  open: import("@angular/core").WritableSignal<boolean>;
  input: import("@angular/core").WritableSignal<T | null | undefined>;
  output: import("@angular/core").WritableSignal<U | null>;
  asked(input: T): void;
  completed(output: U): void;
  /** Fermeture sans résultat. */
  dismissed(): void;
}
/** Contenu d'une modale piloté par un `ModalState<T, U>` : entrée `T` lue via `modalState().input()`, résultat `U` rendu par `confirm()`. */
export declare abstract class TaBaseModal<T = unknown, U = unknown> extends TaAbstractComponent {
  modalState: import("@angular/core").InputSignal<ModalState<T, U> | null>;
  closeEvent: import("@angular/core").OutputEmitterRef<U>;
  constructor();
  isOpen(): boolean;
  /** Ferme avec un résultat : `completed()` sur l'état, puis `closeEvent`. */
  confirm(output: U): void;
  /** Ferme sans résultat. */
  dismiss(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaBaseModal<any, any>, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaBaseModal<any, any>, "ng-component", never, {
    "modalState": {
      "alias": "modalState";
      "required": false;
      "isSignal": true;
    };
  }, {
    "closeEvent": "closeEvent";
  }, never, never, true, never>;
}
export declare const isArray: (variable: unknown) => boolean;
export declare const getUniqueValues: <T>(inputArray: T[], propName: (x: T) => any) => T[];
export declare const getUniqueArray: <T>(array: T[]) => T[];
export declare const isNonNullable: <T>(value: T) => value is NonNullable<T>;
export declare const filterNonNullableItems: <T>(list: T[]) => Array<NonNullable<T>>;
export declare const toArray: <T>(value: T | T[]) => T[];
export declare const keepUniqueObjectByProperty: <T>(list: T[], property: (item: T) => any) => T[];
/**
 * @deprecated
 */
export declare const removeElementsWithSameProperty: <T>(arrayA: T[], arrayB: T[], property: (item: any) => any) => T[];
/**
 * @deprecated
 */
export declare const removeElement: <T>(array: T[], elementToRemove: T) => T[];
export declare const isLight: (color: string) => boolean;
export declare const compare: (a: any, b: any, isAsc: boolean) => number;
export declare const compareHour: (a: Date, b: Date, isAsc: boolean) => number;
/**
 * Liste statique des codes pays ISO 3166-1 alpha-2.
 * Les noms ne sont pas stockés : ils sont résolus/localisés à la volée via
 * `Intl.DisplayNames`, ce qui évite toute dépendance ou appel réseau.
 */
export declare const COUNTRY_CODES: string[];
export interface Country {
  /** Code ISO 3166-1 alpha-2 (ex. "BE"). */
  code: string;
  /** Nom localisé du pays (ex. "Belgique"). */
  name: string;
}
/**
 * Convertit un code pays ISO 3166-1 alpha-2 en nom localisé.
 *
 * @param code Code pays (ex. "BE"). La casse est ignorée.
 * @param locale Locale BCP 47 (ex. "fr", "en"). Par défaut : locale runtime.
 * @returns Le nom localisé du pays, ou le code en majuscules si introuvable.
 */
export declare const getCountryName: (code: string | null | undefined, locale?: string) => string;
/**
 * Ramène un pays à son code ISO 3166-1 alpha-2.
 *
 * Un code connu est rendu en majuscules. Un nom complet (« Belgium »,
 * « Belgique », « België »…) — héritage d'anciens enregistrements — est
 * résolu par comparaison, insensible à la casse et aux accents, avec les noms
 * localisés en anglais, français, néerlandais et allemand. Toute autre valeur
 * donne `null`.
 */
export declare const resolveCountryCode: (value: string | null | undefined) => string | null;
/**
 * Retourne la liste complète des pays (code + nom localisé).
 *
 * Les pays "prioritaires" (ex. Belgique, France...) sont remontés en tête de
 * liste, dans l'ordre fourni ; le reste est trié alphabétiquement par nom.
 *
 * @param locale Locale BCP 47 utilisée pour les noms. Par défaut : locale runtime.
 * @param priorityCodes Codes ISO alpha-2 à mettre en évidence en tête de liste.
 */
export declare const getCountryList: (locale?: string, priorityCodes?: string[]) => Country[];
export declare const toLocalDateString: (utcDateString: string) => string;
export declare const toLocalDate: (utcDateString: string) => Date;
export declare const toUtcDate: (localDateString: Date) => Date;
export declare const diffInHourAndMinutes: (start: string, end: string) => {
  h: string;
  m: string;
};
export declare const isStrictISODateString: (value: string) => boolean;
/**
 * « HH:mm » → minutes depuis minuit. Une valeur absente ou mal formée vaut minuit : un horaire
 * se saisit dans un champ qui contraint déjà sa forme, et zéro reste une heure lisible.
 */
export declare const parseTimeToMinutes: (time: string | null | undefined) => number;
/** Minutes depuis minuit → « HH:mm ». Déborde et revient dans la journée plutôt que d'aller au-delà. */
export declare const formatMinutesToTime: (minutes: number) => string;
/** Lundi 00:00 de la semaine locale qui contient `reference`. */
export declare const startOfLocalWeek: (reference?: Date) => Date;
/** Clé de regroupement par jour local — « 2026-09-15 ». */
export declare const localDayKey: (date: Date | string) => string;
/**
 * Le décalage local par rapport à UTC change-t-il dans les sept prochains jours ? Sert à prévenir
 * qu'un horaire récurrent va se décaler à l'écran sans que personne n'y ait touché.
 */
export declare const hasUpcomingOffsetShift: (reference?: Date) => boolean;
/** Les jours de la semaine dans l'ordre d'affichage européen, lundi en tête (0 = dimanche). */
export declare const WEEK_DAYS_FROM_MONDAY: number[];
/** Clé de traduction (`@ta/ui`) de chaque jour, indexée comme `Date.getDay()` : 0 = dimanche. */
export declare const WEEK_DAY_LABELS: string[];
/** Un créneau qui revient chaque semaine : un jour, une heure de début, une de fin. */
export interface WeeklySlot {
  /** 0 = dimanche, comme `Date.getDay()`. */
  dayOfWeek: number;
  /** « HH:mm ». */
  startTime: string;
  /** « HH:mm ». */
  endTime: string;
}
/**
 * Un créneau hebdomadaire exprimé en UTC, ramené à l'heure locale. Le décalage est celui en
 * vigueur à `reference` : un changement d'heure dans la semaine décalerait l'affichage, ce dont
 * `hasUpcomingOffsetShift` permet de prévenir.
 */
export declare const weeklySlotToLocal: (slot: WeeklySlot, reference?: Date) => WeeklySlot;
/**
 * L'inverse : un créneau saisi en heure locale, exprimé en UTC. `null` si la plage est vide ou
 * inversée, ou si elle franchit minuit UTC — un créneau appartient à un seul jour côté serveur.
 */
export declare const weeklySlotToUtc: (slot: WeeklySlot, reference?: Date) => WeeklySlot | null;
export declare const extractEnum: (allEnum: any, backendOne?: boolean) => {
  value: number;
  name: string;
}[];
export declare const octetsToMo: (octets: number) => number;
export declare const extractExtension: (name: string) => "docx" | "pdf" | "xlsx" | string;
export declare const getBase64FromFile: (file: File) => Promise<string>;
export declare const getBlobImage: (base64: string) => Promise<Blob>;
export declare const compressImage: (blob: Blob) => Promise<Blob>;
export declare const downloadFile: (url: string, filename?: string) => void;
/**
 * Indique si l'appareil courant peut prendre une photo.
 *
 * - Toujours `true` sur une plateforme native (iOS/Android via Capacitor).
 * - Sur le web, `true` uniquement si une caméra (videoinput) est détectée.
 */
export declare const canTakePhoto: () => Promise<boolean>;
export declare const pickImages: () => Promise<FileStructure[]>;
/**
 * Capture une photo via l'appareil. Par défaut, la source `Prompt` laisse
 * l'utilisateur choisir entre l'appareil photo et la galerie ; passer
 * `CameraSource.Camera` pour forcer la prise de vue en direct.
 */
export declare const takePhoto: (source?: CameraSource) => Promise<FileStructure | null>;
export declare const pathToFile: (pic: {
  webPath?: string;
  format: string;
}) => Promise<File | null>;
/**
 * Calculates the proper height of an image with a custom width, preserving the original aspect ratio.
 *
 * @param originalHeight
 * @param originalWidth
 * @param newWidth
 */
export declare const determineNewHeight: (originalHeight: number, originalWidth: number, newWidth: number) => number;
/**
 * Calculates the proper width of an image with a custom height, preserving the original aspect ratio.
 *
 * @param originalWidth
 * @param originalHeight
 * @param newWidth
 */
export declare const determineNewWidth: (originalWidth: number, originalHeight: number, newHeight: number) => number;
/**
 * Calculates the proper height of an image with a custom width, preserving the original aspect ratio.
 *
 * @param originalHeight
 * @param originalWidth
 * @param newWidth
 */
export declare const determineNewSize: (originalHeight: number, originalWidth: number, newWidth: number, newHeight: number) => {
  width: number;
  height: number;
};
export declare const search: (array: string[], term: string) => boolean;
export declare const newGuid: () => string;
export declare const newId: () => number;
/**
 * Deux identifiants désignent-ils le même GUID ?
 *
 * Un GUID circule sous plusieurs écritures — avec ou sans tirets, en
 * majuscules ou en minuscules — selon qu'il sort d'une API, d'une URL ou d'une
 * extension d'erreur. Une valeur absente ne désigne rien : elle n'est jamais
 * égale, pas même à une autre valeur absente.
 */
export declare const sameGuid: (a: string | null | undefined, b: string | null | undefined) => boolean;
/**
 * L'écriture canonique d'un GUID : sans tirets, en minuscules. Sert à comparer, mais aussi à
 * regrouper — une clé de `Set` ou de `Map` ne passe pas par `sameGuid`.
 */
export declare const normalizeGuid: (guid: string) => string;
export declare const s4: () => string;
export declare const sendMail: (mail: string) => void;
export declare const isValidEmail: (email: string) => boolean;
export declare const openMap: (query: string) => void;
export declare const createRange: (number: number) => number[];
export declare const roundToDecimal: (number: number, precision: number) => number;
export declare const percentage: (partialValue: number, totalValue: number) => number;
/**
 * Un nombre lu dans une chaîne qui peut manquer ou n'en pas être un : les API en renvoient
 * (métadonnées, paramètres d'URL). `null` dès que la valeur ne fait pas un nombre fini — à l'appelant
 * de décider quoi montrer, plutôt qu'un `NaN` qui traverse tout l'écran.
 */
export declare const parseNumber: (raw: string | null | undefined) => number | null;
export declare const isPositive: (value: number | null | undefined) => value is number;
/**
 * Montants facturés. Les API de paiement comptent en cents entiers : jamais de flottant sur
 * l'argent tant qu'on calcule, et la conversion se fait au dernier moment, pour l'affichage.
 */
/** Cents → unité principale (euros chez nous), pour le pipe `currency`. */
export declare const centsToEuros: (cents: number | null | undefined) => number;
/** TVA contenue dans un total TTC : `total × taux / (100 + taux)`. */
export declare const vatIncludedCents: (totalCents: number, vatRate: number) => number;
/** Le même total, hors taxe. */
export declare const excludingVatCents: (totalCents: number, vatRate: number) => number;
export declare const isObject: (variable: unknown) => boolean;
export declare const isNotEmptyObject: (variable: any) => boolean;
/**
 * Performs a deep merge of objects and returns new object. Does not modify
 * objects (immutable) and merges arrays via concatenation.
 * @param init object - Initial Object
 * @param {...object} objects - Objects to merge
 * @returns {object} New object with merged key/values
 */
export declare const merge: (override?: boolean) => <T>(init: T, ...objects: Array<any>) => T;
export declare const getPropertyTypes: <T extends object>(obj: T) => { [K in keyof T]: string; };
export declare const ObjectKeys: <T>(object: T) => (keyof T)[];
export declare const ObjectKeysReOrder: <T>(base: T, keysOrder: Array<keyof T>) => T;
export declare const removeObjectKeys: <T extends Record<string, any>>(obj: T, keysToRemove: (keyof T)[]) => Partial<T>;
export declare const compareObjectsByKeys: <T>(obj1: T, obj2: T, keys: Array<keyof T>) => boolean;
export declare const getCivilityIcon: (civility: Civility | null) => TaIconType | null;
export declare const getCivility: (person: {
  naming: any;
}) => Civility | null;
export declare const fullName: (naming?: {
  firstname: string | null;
  lastname: string;
}) => string;
export declare const call: (phoneNumber: string) => void;
type Option = {
  active: string;
  direction: "asc";
};
export declare const sort: (array: any[], options: Option) => any[];
export declare const getFileExtension: (filePath: string) => EFileExtension;
export declare const getFullFileNameFromUrl: (url: string) => string | null;
export declare const trigram: (name: string | null | undefined) => string;
export declare const capitalizeFirstLetter: (value: string) => string;
export declare const convertToNumber: (values?: string[]) => number[];
export declare const isURL: (str: string) => boolean;
export declare const copyTextToClipboard: (text: string, success: (message: string) => void, error: (message: string) => void) => Promise<void>;
export declare const openExternalUrl: (url: string) => void;
export declare const loadStylesheet: (id: string, href: string) => Promise<void>;
export declare function getModifiedValues<T extends object>(current: T, initial: Partial<T>): Partial<T>;
/**
 * Must be used after ngAfterViewInit
 */
export declare class HorizontalScroll {
  private _startX;
  private _scrollLeft;
  private _isDown;
  private readonly _elementRef;
  constructor(element: HTMLElement);
  mouseDown: (event: MouseEvent) => void;
  mouseLeft: () => void;
  mouseMove: (event: MouseEvent) => void;
}
/** Localité (code postal + commune) résolue par le service de recherche d'adresse. */
export interface AddressLocality {
  /** Nom de la commune / localité (ex. "Bruxelles"). */
  city: string;
  /** Code pays ISO alpha-2 (ex. "BE"). */
  country: string;
  /** Latitude du centre de la localité, si disponible. */
  latitude: number | null;
  /** Longitude du centre de la localité, si disponible. */
  longitude: number | null;
  /** Code postal (ex. "1000"). */
  zipCode: string;
}
/**
 * Récupère l'intégralité des codes postaux / communes d'un pays.
 *
 * Source : dataset GeoNames `geonames-postal-code` servi par l'API publique
 * OpenDataSoft (aucune clé requise). L'endpoint `/exports/json` renvoie tous
 * les enregistrements filtrés en une seule requête ; la recherche se fait
 * ensuite côté client. Les résultats sont mis en cache par pays.
 */
export declare class TaAddressLookupService {
  private readonly _http;
  private readonly _baseUrl;
  private readonly _cache;
  /**
   * Renvoie tous les codes postaux / communes du pays donné, triés par code
   * postal puis par nom. Renvoie une liste vide si le pays est inconnu ou en
   * cas d'erreur réseau (le consommateur peut alors basculer en saisie libre).
   *
   * @param country Code pays ISO alpha-2 (ex. "BE").
   */
  getCountryPostalCodes(country: string | null | undefined): Observable<AddressLocality[]>;
  private _mapRecords;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaAddressLookupService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export declare class TaReadOnlyContextService {
  private readonly _readonly$;
  readonly isReadOnly$: import("rxjs").Observable<boolean>;
  setReadonly(value: boolean): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaReadOnlyContextService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export declare class TaSharedMenuService {
  isMinimized$: BehaviorSubject<boolean>;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<TaSharedMenuService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export declare const LOCAL = "config_local";
export declare const APPLICATION_CONFIG: InjectionToken<IApplicationConfig>;
export declare const DEFAULT_USER_LANGUAGE: InjectionToken<Culture>;
export interface ILocalConfig {
  isLocal: boolean;
}
export interface IApplicationConfig {
  isCustomerApplication: boolean;
}
export type IDefaultUserLanguage = Culture;
/**
 * Travail à finir tant que le jeton est encore valide (désinscrire l'appareil des
 * notifications push, par exemple). Best-effort : une erreur ou un silence ne bloque
 * jamais la déconnexion.
 */
export type TaBeforeLogoutHook = () => Promise<unknown> | void;
/** Jeton multi : chaque fournisseur ajoute un hook, le service d'authentification les injecte en tableau. */
export declare const TA_BEFORE_LOGOUT: InjectionToken<TaBeforeLogoutHook[]>;
/** Exécute tous les hooks en parallèle, ignore leurs erreurs et rend la main au plus tard après `timeoutMs`. */
export declare function runBeforeLogoutHooks(hooks: TaBeforeLogoutHook[], timeoutMs?: number): Promise<void>;
/** Hôte d'ingestion par défaut : région UE (Francfort). */
export declare const TA_ANALYTICS_DEFAULT_HOST = "https://eu.i.posthog.com";
/**
 * Libellés d'interface toujours lisibles, même dans une zone masquée (`[data-ph-mask]`) :
 * la navigation, les intitulés de champs, les en-têtes de tableaux. `data-ph-unmask` permet
 * d'en ajouter un ; jamais sur une donnée.
 */
export declare const TA_ANALYTICS_UNMASKED_TEXT_SELECTOR = "nav, label, th, legend, [data-ph-unmask]";
/**
 * Éléments remplacés par un bloc vide : photos, aperçus de pièces, cadres intégrés. Le
 * masquage du texte ne couvre pas les images.
 */
export declare const TA_ANALYTICS_BLOCKED_SELECTOR = "img, picture, video, object, embed, iframe, canvas";
export interface ITaAnalyticsConfig {
  /**
   * Clé du projet PostHog (publique par nature : elle part dans le bundle). Vide = mesure
   * désactivée : rien n'est chargé, aucun bandeau de consentement.
   */
  key: string;
  /** Hôte d'ingestion ; défaut : région UE. */
  host?: string;
  /** Nom de l'application, joint à chaque événement (un projet PostHog peut en recevoir plusieurs). */
  app: string;
  appVersion?: string;
  /**
   * Environnement (`prod`, `dev`…), joint à chaque événement quand un même projet PostHog reçoit
   * plusieurs environnements.
   */
  environment?: string;
  /**
   * Adresses des API de l'application : leurs requêtes portent l'identifiant de session, une
   * erreur serveur se retrouve à côté de l'enregistrement qui l'a provoquée. Ces en-têtes
   * (`X-POSTHOG-SESSION-ID`…) doivent être autorisés par le CORS de l'API, sinon ses requêtes
   * échouent au preflight dès le consentement donné : ne renseigner qu'après l'avoir vérifié.
   */
  apiUrls?: string[];
  /** À monter quand ce qui est collecté change : le bandeau redemande l'accord. Défaut : 1. */
  consentVersion?: number;
  /**
   * Accord acquis sans le demander : pas de bandeau, la mesure démarre aussitôt. Un refus posé
   * dans les réglages reste respecté. Réservé aux environnements de test, sans vraies personnes :
   * en production, l'accord doit être demandé. Défaut : `false`.
   */
  consentGrantedByDefault?: boolean;
  /**
   * SHA-256 de l'adresse e-mail (minuscules, sans espaces) des comptes de l'équipe, exclus de
   * la mesure : l'adresse elle-même ne figure jamais dans le code livré aux navigateurs.
   * `node -e "console.log(require('crypto').createHash('sha256').update('adresse').digest('hex'))"`
   */
  internalAccountHashes?: readonly string[];
  /** Éléments remplacés par un bloc vide dans les enregistrements ; défaut : images, vidéos, cadres. */
  blockSelector?: string;
}
export declare const TA_ANALYTICS_CONFIG: InjectionToken<ITaAnalyticsConfig>;
/**
 * Adresse sans paramètres ni ancre, jetons remplacés : les liens d'invitation, de
 * réinitialisation ou de connexion ne doivent jamais partir chez PostHog.
 */
export declare function sanitizeAnalyticsUrl(value: string): string;
/** Nettoie les adresses de chaque événement (propriétés et propriétés de personne). */
export declare function sanitizeAnalyticsEvent(event: CaptureResult | null): CaptureResult | null;
/**
 * Texte d'un enregistrement : lisible, sauf les données sensibles (`redactText`) et tout le
 * texte des zones masquées.
 */
export declare function maskAnalyticsText(text: string, element?: HTMLElement | null): string;
/** Configuration PostHog commune aux applications. `isSuspended` : aucun événement ne part. */
export declare function analyticsInitConfig(config: ITaAnalyticsConfig, isSuspended: () => boolean): Partial<PostHogConfig>;
/**
 * Gestionnaire d'erreurs posé par `provideAnalytics` : garde le comportement d'Angular (console)
 * et remonte l'erreur à la mesure d'usage, dédoublonnée et plafonnée. Inerte sans consentement.
 * Une application qui a son propre `ErrorHandler` le déclare après `provideAnalytics` et appelle
 * `TaAnalyticsService.captureException`.
 */
export declare class TaAnalyticsErrorHandler extends ErrorHandler {
  private readonly _analytics;
  private readonly _lastSeen;
  private _windowStart;
  private _windowCount;
  handleError(error: unknown): void;
  private _report;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaAnalyticsErrorHandler, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
/**
 * Masquage ciblé des enregistrements de session : l'écran reste lisible, seules les données
 * sensibles sont remplacées par des astérisques.
 *
 *  - adresses e-mail, numéros de téléphone, IBAN, communications structurées, montants :
 *    reconnus par leur forme (`redactText`) ;
 *  - noms de famille : appris dans les réponses de l'API (`taAnalyticsRedactionInterceptor`),
 *    puis masqués partout où ils s'affichent ;
 *  - écrans sensibles (finances, revenus, pièces justificatives) : tout le texte d'un élément
 *    `[data-ph-mask]` est masqué, sauf les libellés d'interface.
 *
 * Les saisies et les images restent masquées en entier (`analytics-config.ts`).
 */
/** Zone dont tout le texte est masqué. */
export declare const TA_ANALYTICS_MASKED_ZONE_SELECTOR = "[data-ph-mask]";
/** Retient les mots d'un nom de famille (`skipFirst` : nom complet « Prénom Nom »). */
export declare function registerSensitiveName(value: string, skipFirst?: boolean): void;
export declare function clearSensitiveNames(): void;
/** Parcourt une réponse JSON et retient les noms de famille qu'elle contient. */
export declare function collectSensitiveNames(body: unknown): void;
/** Texte affiché, données sensibles remplacées par des astérisques (longueur conservée). */
export declare function redactText(text: string): string;
/**
 * Ce que la mesure d'usage retient sur l'appareil, par origine : le choix du bandeau et
 * l'exclusion des appareils de l'équipe. Tout est best-effort : sans stockage local
 * (navigation privée stricte), le choix vaut pour la page.
 */
export declare const TA_ANALYTICS_CONSENT_KEY = "ta-analytics-consent";
export declare const TA_ANALYTICS_INTERNAL_KEY = "ta-analytics-internal";
/** `?ph_optout=1` exclut l'appareil de la mesure, `?ph_optout=0` annule. */
export declare const TA_ANALYTICS_OPTOUT_PARAM = "ph_optout";
export type TaAnalyticsConsentChoice = 'granted' | 'denied';
/** Choix enregistré pour cette version de la collecte ; `null` sans réponse, ou si la version a changé. */
export declare function readStoredAnalyticsConsent(version: number): TaAnalyticsConsentChoice | null;
export declare function storeAnalyticsConsent(choice: TaAnalyticsConsentChoice, version: number): void;
export declare function storeAnalyticsInternalDevice(value: boolean): void;
/** `?ph_optout=1|0` dans l'adresse : `true` / `false`, `null` sans paramètre. */
export declare function analyticsOptOutParam(search: string): boolean | null;
/** L'appareil est exclu de la mesure : paramètre de l'adresse courante, sinon ce qui a été retenu. */
export declare function readAnalyticsInternalDevice(search: string): boolean;
/** Empreinte SHA-256 (hexadécimal) de l'adresse normalisée. */
export declare function analyticsEmailHash(email: string): Promise<string>;
export declare function isInternalAnalyticsEmail(email: string | null | undefined, hashes: readonly string[]): Promise<boolean>;
export type TaAnalyticsProperties = Record<string, string | number | boolean | null | undefined>;
/** Télécharge PostHog à la demande (import dynamique) ; remplaçable dans les tests. */
export declare const TA_ANALYTICS_LOADER: InjectionToken<() => Promise<PostHog>>;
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
export declare class TaAnalyticsService {
  private readonly _config;
  private readonly _document;
  private readonly _loader;
  private readonly _consentVersion;
  private readonly _consent;
  private readonly _internalDevice;
  private _client;
  private _loading;
  private _identity;
  private _context;
  private _suspended;
  /** Choix courant : `null` tant que la personne n'a pas répondu au bandeau. */
  readonly consent: import("@angular/core").Signal<TaAnalyticsConsentChoice | null>;
  /** Cet appareil est exclu de la mesure. */
  readonly internalDevice: import("@angular/core").Signal<boolean>;
  /**
   * La mesure peut s'appliquer : une clé de projet est configurée et l'appareil n'est pas un
   * appareil de l'équipe. Sinon, ni bandeau ni réglage de confidentialité.
   */
  readonly available: import("@angular/core").Signal<boolean>;
  /** Le bandeau attend une réponse. */
  readonly consentPending: import("@angular/core").Signal<boolean>;
  /** Les événements partent : consentement donné sur un appareil qui n'est pas exclu. */
  readonly collecting: import("@angular/core").Signal<boolean>;
  /** Appelé par `provideAnalytics` au démarrage : charge PostHog si l'accord est déjà donné. */
  start(): void;
  setConsent(choice: TaAnalyticsConsentChoice): void;
  setInternalDevice(value: boolean): void;
  /**
   * À la connexion : un compte de l'équipe (`internalAccountHashes`) rend l'appareil interne,
   * la mesure s'arrête aussitôt. Renvoie `true` si le compte est interne.
   */
  excludeInternalAccount(email: string | null | undefined): Promise<boolean>;
  /** Identifie la personne (`user:<id>`). Mémorisé si PostHog n'est pas encore chargé. */
  identify(id: string, props?: TaAnalyticsProperties): void;
  /** Contexte joint à tous les événements suivants (organisation courante, rôle…). */
  setContext(props: TaAnalyticsProperties): void;
  /** Événement métier. Inerte sans consentement. */
  capture(event: string, props?: TaAnalyticsProperties): void;
  /** Déconnexion : la personne suivante sur cet appareil ne doit pas hériter de l'identité. */
  reset(): void;
  /** On agit au nom d'un autre (impersonation) : rien n'est enregistré tant que cela dure. */
  suspend(value: boolean): void;
  /** Erreur du navigateur, déjà dédoublonnée par l'appelant (`TaAnalyticsErrorHandler`). */
  captureException(error: unknown, props?: TaAnalyticsProperties): void;
  /** Lien vers l'enregistrement de la session en cours, à joindre à une demande de support. */
  replayUrl(): string | undefined;
  private _active;
  private _sync;
  private _resume;
  /** Retrait du consentement : on coupe et on oublie l'identité sur cet appareil. */
  private _stop;
  private _load;
  private _registerApp;
  private _applyState;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaAnalyticsService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
/**
 * À déclarer dans `app.config.ts`. Sans clé (`key` vide) tout reste inerte. Charge PostHog au
 * démarrage si l'accord est déjà donné ; le bandeau (`ta-analytics-consent-banner`, @ta/ui) et
 * l'interrupteur des réglages (`ta-analytics-consent-setting`) font le reste.
 */
export declare function provideAnalytics(config: ITaAnalyticsConfig): EnvironmentProviders;
/**
 * À déclarer dans `provideHttpClient(withInterceptors([...]))` : apprend les noms de famille des
 * réponses de l'API pour les masquer dans les enregistrements, seulement quand la mesure est
 * acceptée (sinon rien n'est retenu).
 */
export declare const taAnalyticsRedactionInterceptor: HttpInterceptorFn;
export { TaReadOnlyContextService as ReadOnlyContextService, addDays };