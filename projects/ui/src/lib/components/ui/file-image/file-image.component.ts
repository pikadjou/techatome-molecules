import { Component, input, computed } from '@angular/core';

import { LocalIconComponent } from '@ta/icons';
import { TaIconType } from '@ta/icons';
import { TaSizes } from '@ta/styles';
import { extractExtension } from '@ta/utils';

@Component({
  selector: 'ta-file-image',
  templateUrl: './file-image.component.html',
  styleUrl: './file-image.component.scss',
  imports: [LocalIconComponent],
})
export class FileImageComponent {
  fileName = input.required<string>();

  size = input<TaSizes>('sm');

  readonly extIcon = computed<TaIconType>(() => {
    const ext = extractExtension(this.fileName());

    switch (ext) {
      case 'docx':
        return TaIconType.Doc;
      case 'pdf':
        return TaIconType.Pdf;
      case 'xlsx':
        return TaIconType.Xls;
      default:
        return TaIconType.FileEmpty;
    }
  });
}
