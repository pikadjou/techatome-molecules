import { HttpErrorResponse, HttpEvent, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';

import { tap } from 'rxjs';

import { TaNotificationService } from './notification.service';

/** En-tête de réponse qui porte l'identifiant de trace d'une requête. */
export const TA_ERROR_REFERENCE_HEADER = 'X-Trace-Id';
/** Extension d'une erreur GraphQL qui porte l'identifiant de trace. */
export const TA_ERROR_REFERENCE_EXTENSION = 'traceId';

interface GraphQLErrorsBody {
  errors?: { extensions?: Record<string, unknown> }[];
}

/** Identifiant de trace de la première erreur GraphQL d'un corps de réponse, s'il en porte un. */
export function errorReferenceOfBody(body: unknown): string | null {
  const errors = (body as GraphQLErrorsBody | null | undefined)?.errors;
  if (!Array.isArray(errors)) {
    return null;
  }
  for (const error of errors) {
    const reference = error?.extensions?.[TA_ERROR_REFERENCE_EXTENSION];
    if (typeof reference === 'string' && reference) {
      return reference;
    }
  }
  return null;
}

/**
 * Retient le code d'une requête échouée (`extensions.traceId` d'une erreur GraphQL, sinon l'en-tête
 * `X-Trace-Id` d'une réponse en échec) : la notification d'erreur qui suit l'affiche, à transmettre
 * au support. Une réponse réussie n'est jamais retenue, même si elle porte l'en-tête.
 *
 * L'en-tête n'est lisible que si l'API l'expose (`Access-Control-Expose-Headers`).
 */
export const taErrorReferenceInterceptor: HttpInterceptorFn = (request, next) => {
  const notifications = inject(TaNotificationService);
  return next(request).pipe(
    tap({
      error: (error: unknown) => {
        if (!(error instanceof HttpErrorResponse)) {
          return;
        }
        const reference = errorReferenceOfBody(error.error) ?? error.headers?.get(TA_ERROR_REFERENCE_HEADER);
        if (reference) {
          notifications.setErrorReference(reference);
        }
      },
      next: (event: HttpEvent<unknown>) => {
        if (!(event instanceof HttpResponse)) {
          return;
        }
        // GraphQL répond 200 même en erreur : le code est dans le corps.
        const reference = errorReferenceOfBody(event.body);
        if (reference) {
          notifications.setErrorReference(reference);
        }
      },
    })
  );
};
