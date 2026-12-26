import { Component, computed } from '@angular/core';

import { TranslateModule } from '@ngx-translate/core';

import { TaBaseModal } from '@ta/utils';

import { ButtonComponent } from '../../../../components/ui/button/button.component';
import { TextComponent } from '../../../../components/ui/text/text.component';
import { TaTranslationUI } from '../../../../translation.service';
import { TaModalComponent } from '../../../layout/modal/modal.component';
import { ModalParameter } from '../common-modal';

/** Confirmation Oui/Non : `confirm(true)` sur Oui, `dismiss()` sur Non ou fermeture. */
@Component({
  selector: 'ta-validation-modal',
  templateUrl: './modal-validation.component.html',
  styleUrl: './modal-validation.component.scss',
  imports: [TranslateModule, ButtonComponent, TextComponent, TaModalComponent],
})
export class ValidationModal extends TaBaseModal<ModalParameter | undefined, boolean> {
  public readonly title = computed<string>(() => this.modalState()?.input()?.title ?? 'validation.modal.title');

  public readonly subtitle = computed<string>(() => this.modalState()?.input()?.subtitle ?? 'validation.modal.content');

  constructor() {
    super();
    TaTranslationUI.getInstance();
  }

  public onNoClick(): void {
    this.dismiss();
  }

  public onYesClick(): void {
    this.confirm(true);
  }
}
