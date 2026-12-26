import { AsyncPipe } from '@angular/common';
import { Component, input, output, computed } from '@angular/core';

import { Observable } from 'rxjs';

import { FileListComponent } from '@ta/files-basic';
import { Menu, NavigationComponent } from '@ta/menu';
import { ErrorComponent, LoaderComponent } from '@ta/ui';
import { FileData, FileStructure, FileType, TaBaseComponent } from '@ta/utils';

import { Feature, UploadComponent } from '../upload/files-upload.component';

@Component({
  selector: 'ta-files-display',
  templateUrl: './files-display.component.html',
  styleUrl: './files-display.component.scss',
  imports: [AsyncPipe, LoaderComponent, ErrorComponent, UploadComponent, FileListComponent, NavigationComponent],
})
export class FilesDisplayComponent extends TaBaseComponent {
  files$ = input.required<Observable<FileData[]>>();
  menu = input.required<Menu>();
  canAddFile = input<boolean>(true);
  tempFiles = input.required<FileData[]>();
  fileType = input.required<FileType>();

  fileSelected = output<FileData & { index: number }>();
  moreInformationSelected = output<FileData>();
  fileUploading = output<FileStructure[]>();

  readonly canSelectMultipleFiles = computed<boolean>(() => {
    switch (this.fileType()) {
      case 'Document':
        return false;
      case 'Image':
        return true;
      default:
        return false;
    }
  });

  readonly canDisplayTempsFiles = computed<boolean>(() => this.tempFiles()?.length > 0);

  public getFeature(): Feature[] {
    switch (this.fileType()) {
      case 'Document':
        return ['upload-file'];
      case 'Image':
        return ['upload-pic'];
      default:
        return [];
    }
  }
}
