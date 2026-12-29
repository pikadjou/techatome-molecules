import { NgClass } from '@angular/common';
import { Component, computed, input, output, signal } from '@angular/core';

import { TranslateModule } from '@ngx-translate/core';

import { FontIconComponent } from '@ta/icons';
import { LinkComponent } from '@ta/ui';
import { ModalState, TaBaseComponent, copyTextToClipboard } from '@ta/utils';

import { ENotificationCode } from '../../../enum';
import { TaTranslationNotification } from '../../../translation.service';
import { ErrorBoxModal } from '../../error-box/error-box.component';

/** Nombre de caractères du code affichés ; la copie emporte toujours la valeur entière. */
const REFERENCE_DISPLAY_LENGTH = 8;

@Component({
  selector: 'ta-notification-inline',
  templateUrl: './notification-inline.component.html',
  styleUrl: './notification-inline.component.scss',
  imports: [ErrorBoxModal, FontIconComponent, LinkComponent, NgClass, TranslateModule],
})
export class NotificationInlineComponent extends TaBaseComponent {
  messageInput = input<string>('', { alias: 'message' });

  code = input<ENotificationCode>(ENotificationCode.information);

  showClose = input<boolean>(true);

  /** Code de l'erreur à transmettre au support ; vide : rien n'est affiché. */
  reference = input<string>('');

  askClose = output<void>();

  public readonly referenceCopied = signal(false);
  public readonly shortReference = computed(() => {
    const reference = this.reference();
    return reference.length > REFERENCE_DISPLAY_LENGTH ? `${reference.slice(0, REFERENCE_DISPLAY_LENGTH)}…` : reference;
  });

  public readonly showMessage = computed(() => !!this.messageInput());

  public errorModal = new ModalState<null, null>();

  readonly message = computed<string>(() => this.messageInput());
  readonly isError = computed<boolean>(() => this.code() === ENotificationCode.error);
  readonly isWarning = computed<boolean>(() => this.code() === ENotificationCode.warning);
  readonly isInformation = computed<boolean>(() => this.code() === ENotificationCode.information);
  readonly isSuccess = computed<boolean>(() => this.code() === ENotificationCode.success);

  constructor() {
    super();
    TaTranslationNotification.getInstance();
  }

  public close = () => {
    this.askClose.emit();
  };

  public getIcon(): string {
    if (this.isError()) {
      return 'close-tool';
    }
    if (this.isWarning()) {
      return 'warning';
    }
    if (this.isSuccess()) {
      return 'checked';
    }
    return 'help';
  }

  public getTypeClass(): string {
    if (this.isError()) {
      return 'danger';
    } else if (this.isWarning()) {
      return 'warning';
    } else if (this.isInformation()) {
      return 'info';
    } else if (this.isSuccess()) {
      return 'success';
    } else {
      return '';
    }
  }

  public getTypeKey(): string {
    if (this.isError()) return 'error';
    if (this.isWarning()) return 'warning';
    if (this.isInformation()) return 'info';
    if (this.isSuccess()) return 'success';
    return '';
  }

  public getTypeLabel(): string {
    return 'notification.type.' + this.getTypeKey();
  }

  public getDefaultMessageKey(): string {
    return 'notification.inline.label.' + this.getTypeKey();
  }

  /** Copie le code entier, même quand l'affichage est raccourci. */
  public copyReference(): Promise<void> {
    return copyTextToClipboard(
      this.reference(),
      () => this.referenceCopied.set(true),
      () => this.referenceCopied.set(false)
    );
  }

  public openErrorBox(): void {
    this.errorModal.asked(null);
  }
}
