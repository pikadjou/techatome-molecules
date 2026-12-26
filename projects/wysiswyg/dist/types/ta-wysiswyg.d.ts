/**
 * Generated bundle index. Do not edit.
 */
import EditorJS, { OutputBlockData, OutputBlockData as WysiswgBlockData } from "@editorjs/editorjs";
import { ENotificationCode } from "@ta/notification";
import { TaBaseComponent } from "@ta/utils";
import * as i0 from "@angular/core";
import { AfterViewInit, ElementRef, OnInit } from "@angular/core";
import { Observable } from "rxjs";
import { SafeHtml } from "@angular/platform-browser";
export declare class BlockTextComponent extends TaBaseComponent {
  blocks: import("@angular/core").InputSignal<OutputBlockData<string, any>[]>;
  readonly ENotificationCode: typeof ENotificationCode;
  static ɵfac: i0.ɵɵFactoryDeclaration<BlockTextComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BlockTextComponent, "ta-cms-editor-blocks", never, {
    "blocks": {
      "alias": "blocks";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
/** Outils EditorJS montables ; séparés de `input.component.ts` pour éviter un cycle avec la barre d'outils. */
export type EditorToolType = 'header' | 'list' | 'quote' | 'delimiter' | 'warning' | 'color' | 'image' | 'mention';
export declare const EDITOR_ALL_TOOLS: EditorToolType[];
/** Bloc que la barre sait poser sur la sélection courante. */
export type EditorToolbarBlockTool = 'delimiter' | 'header-1' | 'header-2' | 'header-3' | 'image' | 'list-ordered' | 'list-unordered' | 'paragraph' | 'quote' | 'warning';
/** Action portant sur le bloc courant, indépendamment de son type. */
export type EditorToolbarBlockCommand = 'delete' | 'move-down' | 'move-up';
type EditorToolbarEntry<T> = {
  icon: SafeHtml | null;
  id: T;
  labelKey: string;
  /** Outil EditorJS dont dépend l'entrée ; absent = toujours disponible. */
  requires?: EditorToolType;
  text?: string;
};
export declare class EditorToolbarComponent {
  /** Identifiant du bloc sous le curseur, pour marquer l'outil correspondant. */
  activeTool: import("@angular/core").InputSignal<string | null>;
  labels: import("@angular/core").InputSignal<{
    [key: string]: string;
  }>;
  /** Outils montés dans l'éditeur ; la barre n'offre que ceux-là. */
  enabledTools: import("@angular/core").InputSignal<EditorToolType[]>;
  blockCommand: import("@angular/core").OutputEmitterRef<EditorToolbarBlockCommand>;
  blockTool: import("@angular/core").OutputEmitterRef<EditorToolbarBlockTool>;
  readonly blockCommands: EditorToolbarEntry<EditorToolbarBlockCommand>[];
  readonly deleteCommand: EditorToolbarEntry<EditorToolbarBlockCommand>;
  /** Le paragraphe est le bloc de repli d'EditorJS. */
  private readonly _allBlockTools;
  private readonly _sanitizer;
  readonly blockTools: import("@angular/core").Signal<EditorToolbarEntry<EditorToolbarBlockTool>[]>;
  constructor();
  getLabel(entry: EditorToolbarEntry<string>): string;
  isActive(id: string): boolean;
  private _trust;
  static ɵfac: i0.ɵɵFactoryDeclaration<EditorToolbarComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EditorToolbarComponent, "ta-cms-editor-toolbar", never, {
    "activeTool": {
      "alias": "activeTool";
      "required": false;
      "isSignal": true;
    };
    "labels": {
      "alias": "labels";
      "required": false;
      "isSignal": true;
    };
    "enabledTools": {
      "alias": "enabledTools";
      "required": false;
      "isSignal": true;
    };
  }, {
    "blockCommand": "blockCommand";
    "blockTool": "blockTool";
  }, never, never, true, never>;
}
export type EditorInputSavedData = {
  blocks: WysiswgBlockData[];
  tags: string[];
};
export declare class EditorInputComponent extends TaBaseComponent implements OnInit, AfterViewInit {
  initValue: import("@angular/core").InputSignal<WysiswgBlockData<string, any>[] | null | undefined>;
  setNewValue$: import("@angular/core").InputSignal<Observable<{
    blocks: WysiswgBlockData[] | string | null;
    saveAfter?: boolean;
  }> | undefined>;
  requestSave$: import("@angular/core").InputSignal<Observable<void> | undefined>;
  clear$: import("@angular/core").InputSignal<Observable<void> | undefined>;
  users: import("@angular/core").InputSignal<{
    id: string;
    name: string;
  }[]>;
  saveOnChange: import("@angular/core").InputSignal<boolean>;
  maxHeight: import("@angular/core").InputSignal<boolean>;
  enabledTools: import("@angular/core").InputSignal<EditorToolType[]>;
  placeholder: import("@angular/core").InputSignal<string | undefined>;
  /** Affiche la barre d'outils au-dessus de la zone d'édition. */
  showToolbar: import("@angular/core").InputSignal<boolean>;
  /** Supprime la réserve d'espace basse d'EditorJS, pour les champs courts. */
  isCompact: import("@angular/core").InputSignal<boolean>;
  /** Laisse l'utilisateur régler la hauteur de la zone d'édition. */
  resizable: import("@angular/core").InputSignal<boolean>;
  changed: import("@angular/core").OutputEmitterRef<{
    blocks: WysiswgBlockData[];
  }>;
  saved: import("@angular/core").OutputEmitterRef<EditorInputSavedData>;
  /** Outil du bloc sous le curseur, que la barre met en évidence. */
  readonly activeTool: import("@angular/core").WritableSignal<string | null>;
  readonly toolbarLabels: import("@angular/core").WritableSignal<{
    [key: string]: string;
  }>;
  private _translationService;
  readonly languages: {
    [index: string]: {
      editorjs: {
        i18n: Object;
      } & any;
      toolbar?: {
        [key: string]: string;
      };
    };
  };
  private readonly _documentsService;
  private _saveAfter;
  editorjs: import("@angular/core").Signal<ElementRef<HTMLElement>>;
  editorInstance: EditorJS | null;
  constructor();
  ngOnInit(): void;
  ngAfterViewInit(): void;
  ngOnDestroy(): void;
  save(): Promise<void>;
  init(): EditorJS;
  private _buildTools;
  /** Convertit le bloc courant si EditorJS le permet, sinon insère (ou remplace un bloc vide). */
  applyBlockTool(tool: EditorToolbarBlockTool): Promise<void>;
  /** Déplace ou supprime le bloc courant. */
  applyBlockCommand(command: EditorToolbarBlockCommand): void;
  /** Relit le bloc courant à chaque clic ou frappe ; `Tab` et `/` sont retenus pour ne pas ouvrir la palette EditorJS. */
  private _trackActiveBlock;
  private _updateActiveTool;
  private _getCurrentBlock;
  /** Un titre ou une liste ne disent pas leur variante : on lit le DOM rendu. */
  private _resolveToolId;
  private _getLanguagePack;
  uploadByFile: (file: File) => Promise<{
    success: number;
    file: {
      url: string;
    };
  }>;
  private _onChange;
  private _getTranslation;
  private _extractWithColorTokenStyles;
  private _extractTags;
  static ɵfac: i0.ɵɵFactoryDeclaration<EditorInputComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EditorInputComponent, "ta-cms-editor-input", never, {
    "initValue": {
      "alias": "initValue";
      "required": false;
      "isSignal": true;
    };
    "setNewValue$": {
      "alias": "setNewValue$";
      "required": false;
      "isSignal": true;
    };
    "requestSave$": {
      "alias": "requestSave$";
      "required": false;
      "isSignal": true;
    };
    "clear$": {
      "alias": "clear$";
      "required": false;
      "isSignal": true;
    };
    "users": {
      "alias": "users";
      "required": false;
      "isSignal": true;
    };
    "saveOnChange": {
      "alias": "saveOnChange";
      "required": false;
      "isSignal": true;
    };
    "maxHeight": {
      "alias": "maxHeight";
      "required": false;
      "isSignal": true;
    };
    "enabledTools": {
      "alias": "enabledTools";
      "required": false;
      "isSignal": true;
    };
    "placeholder": {
      "alias": "placeholder";
      "required": false;
      "isSignal": true;
    };
    "showToolbar": {
      "alias": "showToolbar";
      "required": false;
      "isSignal": true;
    };
    "isCompact": {
      "alias": "isCompact";
      "required": false;
      "isSignal": true;
    };
    "resizable": {
      "alias": "resizable";
      "required": false;
      "isSignal": true;
    };
  }, {
    "changed": "changed";
    "saved": "saved";
  }, never, never, true, never>;
}
export declare const convertBlocksToHtml: (blocks: WysiswgBlockData[]) => string;
export { WysiswgBlockData };