/**
 * Generated bundle index. Do not edit.
 */
import { EFileExtension, FileData, FileType, TaAbstractComponent, TaBaseComponent } from "@ta/utils";
import * as i0 from "@angular/core";
import { AfterViewInit, OnChanges, OnDestroy, OnInit, SimpleChanges } from "@angular/core";
import { Observable } from "rxjs";
import ImageEditor from "tui-image-editor";
import { InputSlider, InputUploadValue } from "@ta/form-model";
import { DocumentDto, FileType as FileType$1 } from "@ta/services";
import { TaLazyTranslationService } from "@ta/translation";
export declare class FileListComponent extends TaBaseComponent {
  files: import("@angular/core").InputSignal<FileData<any>[]>;
  canDeleteFile: import("@angular/core").InputSignal<boolean>;
  fileSelected: import("@angular/core").OutputEmitterRef<FileData<any> & {
    index: number;
  }>;
  moreInformationSelected: import("@angular/core").OutputEmitterRef<FileData<any>>;
  fileDeleted: import("@angular/core").OutputEmitterRef<FileData<any>>;
  constructor();
  canDisplayFileType(fileType: FileType): boolean;
  onFileSelected(file: FileData, index: number): void;
  onMoreInformationSelected(file: FileData): void;
  deleteFile(fileData: FileData): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<FileListComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileListComponent, "ta-files-list", never, {
    "files": {
      "alias": "files";
      "required": false;
      "isSignal": true;
    };
    "canDeleteFile": {
      "alias": "canDeleteFile";
      "required": false;
      "isSignal": true;
    };
  }, {
    "fileSelected": "fileSelected";
    "moreInformationSelected": "moreInformationSelected";
    "fileDeleted": "fileDeleted";
  }, never, never, true, never>;
}
type Selection = 'line' | 'shape' | 'text' | '';
type ShapeSelection = 'rect' | 'triangle' | 'circle' | 'line' | '';
export declare class FileEditComponent extends TaBaseComponent implements OnInit, AfterViewInit, OnDestroy {
  imagePath: import("@angular/core").InputSignal<string>;
  saveImage$: import("@angular/core").InputSignal<Observable<null>>;
  savedImage: import("@angular/core").OutputEmitterRef<Blob>;
  tuiImageEditor: ImageEditor;
  readonly selection: import("@angular/core").WritableSignal<Selection>;
  readonly shapeSelection: import("@angular/core").WritableSignal<ShapeSelection>;
  readonly colorHexa: import("@angular/core").WritableSignal<string>;
  colorList: string[];
  readonly objectActivated: import("@angular/core").WritableSignal<any>;
  brushSize: number;
  slider: InputSlider;
  readonly isLight: (color: string) => boolean;
  private readonly _containerRef;
  private readonly _tuiRef;
  private _canvasSize;
  private _intoDrawing;
  constructor();
  ngOnInit(): void;
  ngOnDestroy(): void;
  ngAfterViewInit(): void;
  getHeight(): string;
  getWidth(): string;
  keyPress(event: KeyboardEvent): void;
  showPanel(): boolean;
  changeSelection(newSelection: Selection): void;
  changeShapeSelection(newSelection: ShapeSelection): void;
  undo(): void;
  redo(): void;
  shape(type: 'rect' | 'circle' | 'triangle'): void;
  drawing(type: 'LINE_DRAWING' | 'FREE_DRAWING'): void;
  text(): void;
  changeColor(color: string): void;
  changeBrushSize(size: number): void;
  clear(): void;
  validation(): void;
  onSaveClick: () => Promise<void>;
  private _createImageEditor;
  private _stopDrawing;
  private _reflow;
  private _getSettings;
  static ɵfac: i0.ɵɵFactoryDeclaration<FileEditComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileEditComponent, "ta-files-edit", never, {
    "imagePath": {
      "alias": "imagePath";
      "required": true;
      "isSignal": true;
    };
    "saveImage$": {
      "alias": "saveImage$";
      "required": true;
      "isSignal": true;
    };
  }, {
    "savedImage": "savedImage";
  }, never, never, true, never>;
}
export type PreviewDocumentDto = {
  filename?: string;
  url: string;
  uploadedDate?: string;
  size?: number;
  /** Légende affichée sous la pièce. */
  description?: string;
};
/** Extension d'une pièce : lue sur `filename` en priorité, l'URL pouvant être signée ou sans extension. */
export declare const getDocumentExtension: (document: PreviewDocumentDto | null | undefined) => EFileExtension;
export declare class FilesPreviewComponent extends TaBaseComponent {
  initial: import("@angular/core").InputSignal<PreviewDocumentDto>;
  readonly getDocumentExtension: (document: PreviewDocumentDto | null | undefined) => EFileExtension;
  readonly EFileExtension: typeof EFileExtension;
  constructor();
  download(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<FilesPreviewComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FilesPreviewComponent, "ta-files-preview", never, {
    "initial": {
      "alias": "initial";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export type PreviewModalDataModal = {
  initial: PreviewDocumentDto | null;
};
/** Visionneuse plein écran ; avec `documents`, navigation en galerie. */
export declare class PreviewModal extends TaBaseComponent implements OnChanges {
  open: import("@angular/core").InputSignal<boolean>;
  initial: import("@angular/core").InputSignal<PreviewDocumentDto | null>;
  /** Documents parcourables ; vide, seul `initial` est affiché. */
  documents: import("@angular/core").InputSignal<PreviewDocumentDto[] | null>;
  /** Surtitre de contexte (bien, dossier, personne). */
  overline: import("@angular/core").InputSignal<string>;
  closeEvent: import("@angular/core").OutputEmitterRef<void>;
  readonly EFileExtension: typeof EFileExtension;
  readonly getDocumentExtension: (document: PreviewDocumentDto | null | undefined) => EFileExtension;
  /** Position courante dans la pellicule. */
  index: import("@angular/core").WritableSignal<number>;
  readonly items: import("@angular/core").Signal<PreviewDocumentDto[]>;
  readonly current: import("@angular/core").Signal<PreviewDocumentDto | null>;
  readonly hasGallery: import("@angular/core").Signal<boolean>;
  constructor();
  /** Recale la galerie sur `initial` à chaque ouverture (pas d'effet : écriture de signal interdite en Angular 18). */
  ngOnChanges(changes: SimpleChanges): void;
  select(index: number): void;
  previous(): void;
  next(): void;
  download(): void;
  close(): void;
  onKeydown(event: KeyboardEvent): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<PreviewModal, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PreviewModal, "ta-files-preview-modal", never, {
    "open": {
      "alias": "open";
      "required": true;
      "isSignal": true;
    };
    "initial": {
      "alias": "initial";
      "required": false;
      "isSignal": true;
    };
    "documents": {
      "alias": "documents";
      "required": false;
      "isSignal": true;
    };
    "overline": {
      "alias": "overline";
      "required": false;
      "isSignal": true;
    };
  }, {
    "closeEvent": "closeEvent";
  }, never, never, true, never>;
}
export declare class PdfViewerComponent extends TaAbstractComponent {
  file: import("@angular/core").InputSignal<PreviewDocumentDto>;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<PdfViewerComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PdfViewerComponent, "ta-pdf-viewer", never, {
    "file": {
      "alias": "file";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class ExcelViewerComponent extends TaAbstractComponent {
  file: import("@angular/core").InputSignal<PreviewDocumentDto>;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<ExcelViewerComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ExcelViewerComponent, "ta-excel-viewer", never, {
    "file": {
      "alias": "file";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class ImageViewerComponent {
  file: import("@angular/core").InputSignal<PreviewDocumentDto>;
  static ɵfac: i0.ɵɵFactoryDeclaration<ImageViewerComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ImageViewerComponent, "ta-image-viewer", never, {
    "file": {
      "alias": "file";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class WordViewerComponent extends TaAbstractComponent {
  file: import("@angular/core").InputSignal<PreviewDocumentDto>;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<WordViewerComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WordViewerComponent, "ta-word-viewer", never, {
    "file": {
      "alias": "file";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class DocumentsListComponent extends TaBaseComponent implements OnInit, OnChanges {
  documentsIds: import("@angular/core").InputSignal<string[]>;
  emptyMessage: import("@angular/core").InputSignal<string>;
  actions: import("@angular/core").InputSignal<"" | "select" | "delete">;
  defaultSelected: import("@angular/core").InputSignal<string[]>;
  readonly: import("@angular/core").InputSignal<boolean>;
  remove: import("@angular/core").OutputEmitterRef<string>;
  checkedFilesChanged: import("@angular/core").OutputEmitterRef<InputUploadValue[]>;
  private readonly _documentsService;
  private readonly _checkedFiles;
  FileType: typeof FileType$1;
  readonly documents$: import("@angular/core").Signal<import("rxjs").Observable<DocumentDto[] | undefined>>;
  ngOnInit(): void;
  ngOnChanges(changes: SimpleChanges): void;
  openDocument(doc: DocumentDto): void;
  removeDocument(doc: DocumentDto): void;
  isChecked(doc: DocumentDto): InputUploadValue | undefined;
  check(doc: DocumentDto): void;
  private _fetch;
  static ɵfac: i0.ɵɵFactoryDeclaration<DocumentsListComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DocumentsListComponent, "ta-documents-list", never, {
    "documentsIds": {
      "alias": "documentsIds";
      "required": true;
      "isSignal": true;
    };
    "emptyMessage": {
      "alias": "emptyMessage";
      "required": false;
      "isSignal": true;
    };
    "actions": {
      "alias": "actions";
      "required": false;
      "isSignal": true;
    };
    "defaultSelected": {
      "alias": "defaultSelected";
      "required": false;
      "isSignal": true;
    };
    "readonly": {
      "alias": "readonly";
      "required": false;
      "isSignal": true;
    };
  }, {
    "remove": "remove";
    "checkedFilesChanged": "checkedFilesChanged";
  }, never, never, true, never>;
}
export declare class TaTranslationFiles extends TaLazyTranslationService {
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<TaTranslationFiles, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export {};