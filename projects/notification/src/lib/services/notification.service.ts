import { Injectable, InjectionToken } from "@angular/core";

import { Subject } from "rxjs";

import { newGuid } from "@ta/utils";

import { ENotificationCode } from "../enum";

export type NotificationItem = {
  id: string;
  message: string;
  code: ENotificationCode;
  persistent: boolean;
  /** Code de l'erreur à transmettre au support (identifiant de trace de la requête échouée). */
  reference?: string;
};

/** Durée pendant laquelle le code d'une requête échouée reste rattachable à la notification qui suit. */
const ERROR_REFERENCE_TTL_MS = 10_000;

export const LAZY_SERVICE_TOKEN = new InjectionToken<TaNotificationService>(
  "TaNotificationService"
);

@Injectable({
  providedIn: "root",
})
export class TaNotificationService {
  public id = Math.random();

  public newNotification$ = new Subject<NotificationItem>();

  public removeNotification$ = new Subject<string>();

  private _errorReference: { at: number; value: string } | null = null;

  constructor() {}

  /**
   * Code de la requête qui vient d'échouer (`taErrorReferenceInterceptor`) : la prochaine
   * notification d'erreur l'affiche, puis il est oublié.
   */
  public setErrorReference(reference: string) {
    this._errorReference = { at: Date.now(), value: reference };
  }

  public addNotification(
    message: string,
    code: ENotificationCode,
    persistent?: boolean
  ) {
    const isPersistent =
      persistent !== undefined ? persistent : code === ENotificationCode.error;

    const reference =
      code === ENotificationCode.error ? this._takeErrorReference() : undefined;

    this.newNotification$.next({
      id: newGuid(),
      message,
      code,
      persistent: isPersistent,
      ...(reference ? { reference } : {}),
    });
  }

  public removeNotification(id: string) {
    this.removeNotification$.next(id);
  }

  private _takeErrorReference(): string | undefined {
    const pending = this._errorReference;
    this._errorReference = null;
    if (!pending || Date.now() - pending.at > ERROR_REFERENCE_TTL_MS) {
      return undefined;
    }
    return pending.value;
  }
}
