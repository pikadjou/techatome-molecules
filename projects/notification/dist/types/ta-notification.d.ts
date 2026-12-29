/**
 * Generated bundle index. Do not edit.
 */
import { ModalState, TaBaseComponent } from "@ta/utils";
import * as i0 from "@angular/core";
import { InjectionToken, OnInit } from "@angular/core";
import { Subject } from "rxjs";
import "@ta/server";
import { HttpInterceptorFn } from "@angular/common/http";
export declare enum ENotificationCode {
  none = 0,
  error = 1,
  warning = 2,
  information = 3,
  success = 4
}
export type NotificationItem = {
  id: string;
  message: string;
  code: ENotificationCode;
  persistent: boolean;
  /** Code de l'erreur à transmettre au support (identifiant de trace de la requête échouée). */
  reference?: string;
};
export declare const LAZY_SERVICE_TOKEN: InjectionToken<TaNotificationService>;
export declare class TaNotificationService {
  id: number;
  newNotification$: Subject<NotificationItem>;
  removeNotification$: Subject<string>;
  private _errorReference;
  constructor();
  /**
   * Code de la requête qui vient d'échouer (`taErrorReferenceInterceptor`) : la prochaine
   * notification d'erreur l'affiche, puis il est oublié.
   */
  setErrorReference(reference: string): void;
  addNotification(message: string, code: ENotificationCode, persistent?: boolean): void;
  removeNotification(id: string): void;
  private _takeErrorReference;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaNotificationService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export declare class NotificationBoxComponent extends TaBaseComponent {
  list: import("@angular/core").WritableSignal<NotificationItem[]>;
  private _notificationService;
  constructor();
  dismiss(id: string): void;
  private _remove;
  static ɵfac: i0.ɵɵFactoryDeclaration<NotificationBoxComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NotificationBoxComponent, "ta-notification-box", never, {}, {}, never, never, true, never>;
}
export declare class NotificationInlineComponent extends TaBaseComponent {
  messageInput: import("@angular/core").InputSignal<string>;
  code: import("@angular/core").InputSignal<ENotificationCode>;
  showClose: import("@angular/core").InputSignal<boolean>;
  /** Code de l'erreur à transmettre au support ; vide : rien n'est affiché. */
  reference: import("@angular/core").InputSignal<string>;
  askClose: import("@angular/core").OutputEmitterRef<void>;
  readonly referenceCopied: import("@angular/core").WritableSignal<boolean>;
  readonly shortReference: import("@angular/core").Signal<string>;
  readonly showMessage: import("@angular/core").Signal<boolean>;
  errorModal: ModalState<null, null>;
  readonly message: import("@angular/core").Signal<string>;
  readonly isError: import("@angular/core").Signal<boolean>;
  readonly isWarning: import("@angular/core").Signal<boolean>;
  readonly isInformation: import("@angular/core").Signal<boolean>;
  readonly isSuccess: import("@angular/core").Signal<boolean>;
  constructor();
  close: () => void;
  getIcon(): string;
  getTypeClass(): string;
  getTypeKey(): string;
  getTypeLabel(): string;
  getDefaultMessageKey(): string;
  /** Copie le code entier, même quand l'affichage est raccourci. */
  copyReference(): Promise<void>;
  openErrorBox(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<NotificationInlineComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NotificationInlineComponent, "ta-notification-inline", never, {
    "messageInput": {
      "alias": "message";
      "required": false;
      "isSignal": true;
    };
    "code": {
      "alias": "code";
      "required": false;
      "isSignal": true;
    };
    "showClose": {
      "alias": "showClose";
      "required": false;
      "isSignal": true;
    };
    "reference": {
      "alias": "reference";
      "required": false;
      "isSignal": true;
    };
  }, {
    "askClose": "askClose";
  }, never, ["*"], true, never>;
}
type NotificationFilter = {
  projectId?: string;
  isNew?: boolean | null;
  take?: number | null;
} | null;
export declare class BulletComponent extends TaBaseComponent implements OnInit {
  filters: import("@angular/core").InputSignal<NotificationFilter>;
  private _notificationDataService;
  readonly number$: import("@angular/core").Signal<import("rxjs").Observable<number>>;
  constructor();
  ngOnInit(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<BulletComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BulletComponent, "ta-notification-bullet", never, {
    "filters": {
      "alias": "filters";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
/** En-tête de réponse qui porte l'identifiant de trace d'une requête. */
export declare const TA_ERROR_REFERENCE_HEADER = "X-Trace-Id";
/** Extension d'une erreur GraphQL qui porte l'identifiant de trace. */
export declare const TA_ERROR_REFERENCE_EXTENSION = "traceId";
/** Identifiant de trace de la première erreur GraphQL d'un corps de réponse, s'il en porte un. */
export declare function errorReferenceOfBody(body: unknown): string | null;
/**
 * Retient le code d'une requête échouée (`extensions.traceId` d'une erreur GraphQL, sinon l'en-tête
 * `X-Trace-Id` d'une réponse en échec) : la notification d'erreur qui suit l'affiche, à transmettre
 * au support. Une réponse réussie n'est jamais retenue, même si elle porte l'en-tête.
 *
 * L'en-tête n'est lisible que si l'API l'expose (`Access-Control-Expose-Headers`).
 */
export declare const taErrorReferenceInterceptor: HttpInterceptorFn;
export {};