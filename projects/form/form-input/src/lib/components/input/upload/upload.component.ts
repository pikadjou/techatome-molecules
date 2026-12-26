import { Component, ElementRef, OnInit, inject, output, viewChild, signal } from '@angular/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';

import { FilePicker, PickedFile } from '@capawesome/capacitor-file-picker';
import { TranslateModule } from '@ngx-translate/core';

import { InputUpload, InputUploadValue } from '@ta/form-model';
import { FontIconComponent } from '@ta/icons';
import { DocumentDto, TaDocumentsService } from '@ta/services';
import { ButtonComponent, LinkComponent, LoaderComponent, MegaoctetComponent, TextComponent } from '@ta/ui';
import { downloadFile, isNonNullable } from '@ta/utils';

import { TaAbstractInputComponent } from '../../abstract.component';

type InProgressFile = {
  name: string;
  progress: number;
  completed: DocumentDto | null;
};

@Component({
  selector: 'ta-input-upload',
  templateUrl: './upload.component.html',
  styleUrl: './upload.component.scss',
  imports: [
    FontIconComponent,
    ButtonComponent,
    TranslateModule,
    TextComponent,
    MegaoctetComponent,
    LinkComponent,
    LoaderComponent,
    MatProgressBarModule,
  ],
})
export class UploadComponent extends TaAbstractInputComponent<InputUpload> implements OnInit {
  uploadStatusChanged = output<boolean>();

  fileDropEl = viewChild<ElementRef<HTMLElement>>('fileDropRef');

  private readonly _documentsService = inject(TaDocumentsService);
  private _invervalId: number;

  public readonly inProgressFiles = signal<InProgressFile[]>([]);

  constructor() {
    super();

    this._invervalId = window.setInterval(() => {
      if (this.inProgressFiles().every(file => file.progress >= 95)) {
        return;
      }
      for (const file of this.inProgressFiles()) {
        if (file.progress < 95) {
          file.progress += 5;
        }
      }
      this.inProgressFiles.update(files => [...files]);
    }, 1000);
  }

  override ngOnInit() {
    super.ngOnInit();
    const files = this.input().value;
    if (files && files.length > 0) {
      const ids = files.map(file => file.id);
      this.requestState.asked();
      this._registerSubscription(
        this._documentsService.fetchDocuments$(ids).subscribe({
          next: () => {
            const documents = this._documentsService.getDocuments(ids);
            this.inProgressFiles.update(files => [
              ...files,
              ...(documents ?? []).map(doc => ({
                name: doc.description ?? '',
                completed: doc,
                progress: 100,
              })),
            ]);
            this.requestState.completed();
          },
        })
      );
    }
  }
  override ngOnDestroy(): void {
    window.clearInterval(this._invervalId);
  }
  public onFileDropped($event: any) {
    this.prepareFilesList($event);
  }

  public fileBrowseHandler(files: any) {
    this.prepareFilesList(files.files);
  }

  public openDocument(doc: DocumentDto) {
    downloadFile(doc.url);
  }

  public isValidDocumentList() {
    if (this.inProgressFiles().length === 0) {
      return false;
    }
    return !this.inProgressFiles().find(file => file.progress < 100);
  }
  public validation() {
    const values: InputUploadValue[] = this.inProgressFiles()
      .map(file =>
        file.completed
          ? {
              id: file.completed.id,
              name: file.completed.description ?? '',
              url: file.completed.url,
            }
          : null
      )
      .filter(isNonNullable);

    this.input().confirmValue(values);
  }

  public deleteInProgressFile(name: string) {
    this.inProgressFiles.update(files => files.filter(file => file.name !== name));
    this._refreshUploadStatus();
  }
  public deleteFile(id: string) {
    this.inProgressFiles.update(files => files.filter(file => file.completed?.id !== id));
    this._refreshUploadStatus();
  }

  public prepareFilesList(files: File[]) {
    for (const item of files) {
      const inProgressFile: InProgressFile = {
        name: item.name,
        progress: 0,
        completed: null,
      };
      this.inProgressFiles.update(files => [...files, inProgressFile]);
      this.uploadStatusChanged.emit(false);

      this._registerSubscription(
        this._documentsService.addDocument$({ file: item }).subscribe({
          next: data => {
            inProgressFile.progress = 100;
            inProgressFile.completed = data;
            this.inProgressFiles.update(files => [...files]);

            this._refreshUploadStatus();
            if (!this.input().confirmButton) {
              this.validation();
            }
          },
        })
      );
    }
  }

  public async uploadFile() {
    // todo move into a capacitor filesystem service
    const pickFiles = await FilePicker.pickFiles({
      multiple: true,
      types: [
        // pdf
        'application/pdf',
        // word
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/msword',
        // excel
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        // text
        'text/plain',
      ],
    });

    const files = [];
    for (let file of pickFiles.files) {
      if (!file || !file.blob) continue;

      files.push(this._localToFile(file));
    }
    this.prepareFilesList(files);
  }

  private _refreshUploadStatus() {
    const allComplete = this.inProgressFiles().every(file => file.progress === 100);
    this.uploadStatusChanged.emit(allComplete);
  }

  private _localToFile(file: PickedFile): File {
    return new File([file.blob!], file.name, {
      type: file.mimeType,
    });
  }
}
