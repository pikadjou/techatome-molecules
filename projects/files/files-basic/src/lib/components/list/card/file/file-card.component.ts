import { Component, input, output, computed } from '@angular/core';

import { FontIconComponent, LocalIconComponent } from '@ta/icons';
import { TaIconType } from '@ta/icons';
import {
  BadgeComponent,
  CardComponent,
  CardContentComponent,
  CardCtaComponent,
  CardHeaderComponent,
  CardTagComponent,
  CardTitleComponent,
  TitleComponent,
  TrigramComponent,
} from '@ta/ui';
import { EFileExtension, FileData } from '@ta/utils';

@Component({
  selector: 'ta-file-card',
  templateUrl: './file-card.component.html',
  styleUrl: './file-card.component.scss',
  imports: [
    BadgeComponent,
    CardComponent,
    CardContentComponent,
    CardCtaComponent,
    CardHeaderComponent,
    CardTagComponent,
    CardTitleComponent,
    FontIconComponent,
    LocalIconComponent,
    TitleComponent,
    TrigramComponent,
  ],
})
export class FileCardComponent {
  file = input.required<FileData>();

  fileSelected = output<FileData>();

  moreInformationSelected = output<FileData>();

  readonly localIcon = computed(() => {
    switch (this.file().fileExtension) {
      case EFileExtension.PDF:
        return TaIconType.Pdf;
      case EFileExtension.Word:
        return TaIconType.Doc;
      case EFileExtension.Excel:
        return TaIconType.Excel;
      case EFileExtension.Image:
        return TaIconType.Image;
      default:
        return TaIconType.UnknownFile;
    }
  });

  readonly fileType = computed<string | null>(() => this.file().fileMetaData?.fileType?.translatedValue || null);

  readonly userTrigram = computed<string | null>(() => this.file().fileMetaData?.owner?.naming?.trigram || null);

  readonly fileSize = computed<number | null>(() => this.file().fileMetaData?.fileSize || null);

  readonly fileName = computed<string | null>(() => this.file().fileMetaData?.fileName || null);

  public onHeaderClicked() {
    this.moreInformationSelected.emit(this.file());
  }

  public onBodyClicked() {
    this.fileSelected.emit(this.file());
  }
}
