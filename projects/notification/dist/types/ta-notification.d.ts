/**
 * Generated bundle index. Do not edit.
 */
import { ModalState, TaBaseComponent } from "@ta/utils";
import * as i0 from "@angular/core";
import { InjectionToken, OnInit } from "@angular/core";
import { Subject } from "rxjs";
import "@ta/server";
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
};
export declare const LAZY_SERVICE_TOKEN: InjectionToken<TaNotificationService>;
export declare class TaNotificationService {
  id: number;
  newNotification$: Subject<NotificationItem>;
  removeNotification$: Subject<string>;
  constructor();
  addNotification(message: string, code: ENotificationCode, persistent?: boolean): void;
  removeNotification(id: string): void;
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
  askClose: import("@angular/core").OutputEmitterRef<void>;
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
export {};