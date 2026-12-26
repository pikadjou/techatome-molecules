import { Component, computed } from '@angular/core';

import { FileListComponent } from '@ta/files-basic';
import { InputSchema } from '@ta/form-model';
import { LocalIconComponent } from '@ta/icons';
import { ButtonComponent } from '@ta/ui';
import { FileData, FileStructure, ModalState, getBase64FromFile } from '@ta/utils';

import { TaAbstractInputComponent } from '../../abstract.component';
import { inputValue } from '../../../helpers/input-signals';
import { InputLayoutComponent } from '../../input-layout/input-layout.component';
import { InputSchemaModal } from './modal/input-schema-modal.component';

@Component({
  selector: 'ta-input-schema',
  templateUrl: './input-schema.component.html',
  styleUrl: './input-schema.component.scss',
  imports: [LocalIconComponent, ButtonComponent, FileListComponent, InputLayoutComponent, InputSchemaModal],
})
export class InputSchemaComponent extends TaAbstractInputComponent<InputSchema> {
  public schemaModal = new ModalState<null, { file: FileStructure }>();

  private readonly _value = inputValue(this.input);

  public readonly pics = computed<FileData[] | null>(() => {
    const url = this._value();
    return url ? [{ id: 0, type: 'Image', url }] : null;
  });

  public readonly isCircularButton = computed(() => (this.pics()?.length ?? 0) > 0);

  constructor() {
    super();
  }

  public openDialog(): void {
    this.schemaModal.asked(null);
  }

  public async onSavedFile(data: { file: FileStructure }): Promise<void> {
    if (!data?.file) return;
    const update = this.input().update;
    if (update) {
      const pics = await update([data.file]);
      if (pics && pics.length > 0 && data.file.file) {
        this.input().formControl?.setValue(await getBase64FromFile(data.file.file));
      }
    }
  }
}
