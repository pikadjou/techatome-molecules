import { Component, inject } from '@angular/core';

import { ServerError, TaServerErrorService } from '@ta/server';
import { ButtonComponent, TaModalComponent, TextComponent } from '@ta/ui';
import { TaBaseModal, copyTextToClipboard } from '@ta/utils';

import { ENotificationCode } from '../../enum';
import { LAZY_SERVICE_TOKEN } from '../../services/notification.service';

@Component({
  selector: 'ta-error-box',
  templateUrl: './error-box.component.html',
  styleUrl: './error-box.component.scss',
  imports: [ButtonComponent, TaModalComponent, TextComponent],
})
/** Liste des erreurs serveur ; sans entrée ni résultat. */
export class ErrorBoxModal extends TaBaseModal<null, null> {
  protected _notificationService = inject(LAZY_SERVICE_TOKEN);

  private readonly _errorService = inject(TaServerErrorService);

  public readonly errorList = this._errorService.notifications;

  /** Ce que l'utilisateur lit : les messages du serveur, à défaut celui de l'erreur. */
  public messages(entity: ServerError): string[] {
    const serverMessages = (entity.errorsMessage ?? []).map(m => m.message).filter(message => !!message);

    const fallback = entity.error?.message;

    if (serverMessages.length > 0) {
      return serverMessages;
    }
    return fallback ? [fallback] : [];
  }

  public copyContent = async (entity: ServerError) => {
    const successNotification = (message: string) => {
      this._notificationService.addNotification(message, ENotificationCode.success);
    };
    const errorNotification = (message: string) => {
      this._notificationService.addNotification(message, ENotificationCode.error);
    };

    await copyTextToClipboard(this._formatEntityForClipboard(entity), successNotification, errorNotification);
  };

  private _formatEntityForClipboard(entity: ServerError): string {
    const errorMessages = entity.errorsMessage?.map(m => `- ${m.message}`).join('\n') ?? 'No error messages';

    return `
      🔴 Error Name:
      ${entity.error?.name ?? 'N/A'}

      💬 Message:
      ${entity.error?.message ?? 'N/A'}

      📜 Stack:
      ${entity.error?.stack ?? 'N/A'}

      📄 Query:
      ${entity.query ?? 'N/A'}

      📦 Variables:
      ${JSON.stringify(entity.variables, null, 2)}

      🧾 Error Messages:
      ${errorMessages}
      `.trim();
  }
}
