/**
 * Generated bundle index. Do not edit.
 */
import { Observable } from "rxjs";
import { Menu } from "@ta/menu";
import { FileData, FileStructure, FileType, TaBaseComponent } from "@ta/utils";
import { ActionButtonData } from "@ta/ui";
import * as i0 from "@angular/core";
import { InputBase } from "@ta/form-model";
import { TranslatedEnumeration, User } from "@ta/services";
export type Feature = 'take-pic' | 'upload-pic' | 'upload-file';
export declare class UploadComponent {
  features: import("@angular/core").InputSignal<Feature[]>;
  canSelectMultipleFiles: import("@angular/core").InputSignal<boolean>;
  showInActionButton: import("@angular/core").InputSignal<boolean>;
  filesPicked: import("@angular/core").OutputEmitterRef<FileStructure[]>;
  readonly addActions: import("@angular/core").Signal<ActionButtonData[]>;
  private _haveFeature;
  private _takePic;
  private _uploadPic;
  private _uploadFile;
  private _localToFile;
  static ɵfac: i0.ɵɵFactoryDeclaration<UploadComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UploadComponent, "ta-files-upload", never, {
    "features": {
      "alias": "features";
      "required": false;
      "isSignal": true;
    };
    "canSelectMultipleFiles": {
      "alias": "canSelectMultipleFiles";
      "required": false;
      "isSignal": true;
    };
    "showInActionButton": {
      "alias": "showInActionButton";
      "required": false;
      "isSignal": true;
    };
  }, {
    "filesPicked": "filesPicked";
  }, never, never, true, never>;
}
export declare class FilesDisplayComponent extends TaBaseComponent {
  files$: import("@angular/core").InputSignal<Observable<FileData<any>[]>>;
  menu: import("@angular/core").InputSignal<Menu<import("@ta/menu").MenuBase>>;
  canAddFile: import("@angular/core").InputSignal<boolean>;
  tempFiles: import("@angular/core").InputSignal<FileData<any>[]>;
  fileType: import("@angular/core").InputSignal<FileType>;
  fileSelected: import("@angular/core").OutputEmitterRef<FileData<any> & {
    index: number;
  }>;
  moreInformationSelected: import("@angular/core").OutputEmitterRef<FileData<any>>;
  fileUploading: import("@angular/core").OutputEmitterRef<FileStructure[]>;
  readonly canSelectMultipleFiles: import("@angular/core").Signal<boolean>;
  readonly canDisplayTempsFiles: import("@angular/core").Signal<boolean>;
  getFeature(): Feature[];
  static ɵfac: i0.ɵɵFactoryDeclaration<FilesDisplayComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FilesDisplayComponent, "ta-files-display", never, {
    "files$": {
      "alias": "files$";
      "required": true;
      "isSignal": true;
    };
    "menu": {
      "alias": "menu";
      "required": true;
      "isSignal": true;
    };
    "canAddFile": {
      "alias": "canAddFile";
      "required": false;
      "isSignal": true;
    };
    "tempFiles": {
      "alias": "tempFiles";
      "required": true;
      "isSignal": true;
    };
    "fileType": {
      "alias": "fileType";
      "required": true;
      "isSignal": true;
    };
  }, {
    "fileSelected": "fileSelected";
    "moreInformationSelected": "moreInformationSelected";
    "fileUploading": "fileUploading";
  }, never, never, true, never>;
}
interface UploadDocumentData {
  description?: string;
  documentTypes$: Observable<TranslatedEnumeration[]>;
}
export declare class TaUploadDocumentFormService {
  constructor();
  getGroupForm(data: UploadDocumentData): InputBase<any>[];
  static ɵfac: i0.ɵɵFactoryDeclaration<TaUploadDocumentFormService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export interface FileMetadata {
  creationDate: string;
  owner: User | null;
  fileSize: number;
  fileType: TranslatedEnumeration;
  description: string;
  fileName: string;
}
export interface Document {
  id: number;
  url: string;
  isOwner: boolean;
  fileMetadata: FileMetadata;
}
export { TaUploadDocumentFormService as UploadDocumentFormService };