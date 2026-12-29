import { ErrorHandler, Injectable, inject } from '@angular/core';

import { isNonNullable } from '../utils/array';
import { TaAnalyticsService } from './analytics.service';

/** Fenêtre pendant laquelle une même erreur n'est remontée qu'une fois. */
const DEDUP_WINDOW_MS = 10_000;
/** Plafond d'erreurs distinctes par minute (boucle de rendu qui lève en continu). */
const MAX_REPORTS_PER_MINUTE = 20;
const MINUTE_MS = 60_000;

/** Les rejets de promesse arrivent parfois enveloppés (`{ rejection }`). */
function unwrap(error: unknown): unknown {
  return error && typeof error === 'object' && 'rejection' in error
    ? (error as { rejection: unknown }).rejection
    : error;
}

function signatureOf(error: unknown): string {
  if (error instanceof Error) {
    return `${error.name}:${error.message}`;
  }
  return String(error);
}

/**
 * Gestionnaire d'erreurs posé par `provideAnalytics` : garde le comportement d'Angular (console)
 * et remonte l'erreur à la mesure d'usage, dédoublonnée et plafonnée. Inerte sans consentement.
 * Une application qui a son propre `ErrorHandler` le déclare après `provideAnalytics` et appelle
 * `TaAnalyticsService.captureException`.
 */
@Injectable()
export class TaAnalyticsErrorHandler extends ErrorHandler {
  private readonly _analytics = inject(TaAnalyticsService);
  private readonly _lastSeen = new Map<string, number>();
  private _windowStart = 0;
  private _windowCount = 0;

  public override handleError(error: unknown): void {
    super.handleError(error);
    try {
      this._report(unwrap(error));
    } catch {
      // La remontée d'une erreur ne doit jamais en provoquer une autre.
    }
  }

  private _report(error: unknown): void {
    const now = Date.now();
    const signature = signatureOf(error);
    const last = this._lastSeen.get(signature);
    this._lastSeen.set(signature, now);
    if (isNonNullable(last) && now - last < DEDUP_WINDOW_MS) {
      return;
    }
    if (now - this._windowStart > MINUTE_MS) {
      this._windowStart = now;
      this._windowCount = 0;
      this._lastSeen.clear();
      this._lastSeen.set(signature, now);
    }
    if (++this._windowCount > MAX_REPORTS_PER_MINUTE) {
      return;
    }
    this._analytics.captureException(error);
  }
}
