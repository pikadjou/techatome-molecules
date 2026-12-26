/**
 * Generated bundle index. Do not edit.
 */
import * as i0 from "@angular/core";
import { OnInit, Signal, TemplateRef } from "@angular/core";
import { BehaviorSubject, Observable, Subject } from "rxjs";
import { InputBase, InputChoicesOption, InputTextBox } from "@ta/form-model";
import { TaBaseComponent } from "@ta/utils";
export declare enum ParameterType {
  Unknown = 0,
  String = 1,
  Number = 2,
  Boolean = 3,
  DateTime = 4,
  Enum = 5,
  Relation = 6,
  Range = 7,
  Locality = 8,
  Choices = 9
}
/** Comment une colonne se filtre : le grid en tire le champ et le critère, le parent ne fait que déclarer. */
export interface ColFilterOptions {
  /** Classe du champ dans le formulaire de filtres (grille 12 colonnes) ; `full` à défaut. */
  class?: string;
  /** Rendu brut sous le champ : à traduire avant. */
  message?: string;
  /** Opérateur du critère, quand celui du type ne convient pas (`>=` pour un seuil, une date au plus tôt…). */
  operator?: FilterType;
  /** Enum, Choices : les options proposées. */
  options$?: Observable<{
    id: string;
    name: string;
    data?: unknown;
  }[]>;
  /** Enum : libellé de l'option « indifférent » qui retire le critère. */
  anyLabel?: string;
  /** Choices : rendu de la liste à la place des pastilles. */
  choiceTemplate?: TemplateRef<any>;
  /** Range : la piste ; une extrémité en butée ne borne rien. */
  range?: {
    min: number;
    max: number;
    step?: number;
    format?: (value: number, end: boolean) => string;
  };
  /** DateTime avec `operator` : première date sélectionnable. */
  minDate?: Date | 'today';
}
export interface ColMetaData<T = unknown> {
  name: keyof T;
  type: ParameterType;
  /** Clé de traduction du titre et du filtre ; `grid.<scope>.core.<champ>` à défaut. */
  label?: string;
  filter?: ColFilterOptions;
  isSearchField?: boolean;
  notDisplayable?: boolean;
  showOnSearch?: boolean;
  highlighted?: boolean;
  multivalues?: boolean;
  enumValues?: string[];
  dataSearch$?: (search?: string) => Observable<InputChoicesOption[]>;
  manyToOneOptions?: {
    field: string;
    model: string;
    data$: (id: number[]) => Observable<string[]>;
  };
  template?: TemplateRef<{
    $implicit: T;
    value: any;
  }>;
  width?: string;
  /** Alignement du contenu de la colonne — les montants se lisent à droite. */
  align?: 'left' | 'center' | 'right';
}
export type FilterType = '=' | '!=' | 'like' | '<' | '>' | '<=' | '>=' | 'in' | 'regex' | 'starts' | 'ends';
export interface Filter {
  field: string;
  type: FilterType;
  value: any;
}
export interface ColConfig {
  key: string;
  title: string;
  sortable: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
  template?: TemplateRef<any>;
}
export type ActiveFilter = {
  key: string;
  values: Filter[];
};
export type Sort = {
  field: string;
  dir: 'asc' | 'desc';
};
export type GridOptions<T> = (services?: any) => {
  key: string;
  colsMetaData: ColMetaData<T>[];
  preset?: Preset[];
};
/**
 * Comment la source numérote ses pages : `page` demande une page par son rang et connaît le total,
 * `cursor` demande la suite à partir d'un curseur et empile les réponses (les connexions Relay ne
 * savent pas compter).
 */
/** `cursor` : « voir plus » qui allonge la liste ; `cursor-pages` : pages navigables, sans total connu. */
export type PaginationMode = 'page' | 'cursor' | 'cursor-pages';
export type ajaxResponse<T> = {
  data: T[];
  last_page: number;
  total: number;
  /** Mode `cursor` : reste-t-il une page, et à partir d'où la demander. */
  hasNextPage?: boolean;
  endCursor?: string | null;
};
export type ajaxRequestFuncParams = {
  filter: Filter[];
  sort: Sort[];
  groupBy: string | null;
  page: number;
  size: number;
  colsMetaData: ColMetaData<any>[];
  /** Mode `cursor` : `null` pour la première page, sinon la fin de la précédente. */
  cursor: string | null;
};
export type ViewType = 'grid' | 'card';
export type Preset = {
  name: string;
  filters: Filter[];
};
/** Ce qui identifie une ligne : un entier côté SQL, un GUID côté GraphQL. */
export type RowId = number | string;
export interface ITableStateServices<T> {
  getData$: (params: ajaxRequestFuncParams) => Observable<ajaxResponse<T>>;
}
export interface ITableStateParams<T> {
  colsMetaData: ColMetaData<T>[];
  data?: T[];
  services?: ITableStateServices<T>;
  initialFilter?: Filter[];
  onDataUpdate?: (total: number) => void;
  /** Par défaut `page` ; `cursor` pour une source qui ne sait pas compter (connexion Relay). */
  pagination?: PaginationMode;
  pageSize?: number;
}
export declare class TaTableState<T> {
  readonly rows: import("@angular/core").WritableSignal<T[]>;
  readonly currentPage: import("@angular/core").WritableSignal<number>;
  readonly pageSize: import("@angular/core").WritableSignal<number>;
  readonly totalItems: import("@angular/core").WritableSignal<number>;
  readonly totalPages: import("@angular/core").Signal<number>;
  readonly sortField: import("@angular/core").WritableSignal<string | null>;
  readonly sortDir: import("@angular/core").WritableSignal<"asc" | "desc">;
  readonly filters: import("@angular/core").WritableSignal<Filter[]>;
  readonly groupByField: import("@angular/core").WritableSignal<string | null>;
  readonly isLoading: import("@angular/core").WritableSignal<boolean>;
  readonly errorMessage: import("@angular/core").WritableSignal<string>;
  /** Mode `cursor` : la suite existe-t-elle, et d'où la reprendre. */
  readonly hasNextPage: import("@angular/core").WritableSignal<boolean>;
  readonly endCursor: import("@angular/core").WritableSignal<string | null>;
  /** Mode `cursor-pages` : le curseur de début de chaque page déjà connue (`null` pour la première). */
  readonly cursorPages: import("@angular/core").WritableSignal<(string | null)[]>;
  /** Un identifiant de ligne peut être un nombre ou un GUID, selon la source. */
  readonly selectedIds: import("@angular/core").WritableSignal<Set<RowId>>;
  readonly selectionChanged$: Subject<RowId[]>;
  readonly rowClicked$: Subject<T>;
  readonly isReady$: BehaviorSubject<boolean>;
  readonly isDataReady$: BehaviorSubject<boolean>;
  private _services;
  private _pagination;
  /** Mode `cursor` : la prochaine réponse s'ajoute au lieu de remplacer. */
  private _appendNext;
  private _allData;
  private _colsMetaData;
  private _fetchTimer;
  private _fetchId;
  private _onDataUpdate?;
  init(params: ITableStateParams<T>): void;
  getData(): T[];
  getPage(): number;
  getPageMax(): number;
  isCursorMode(): boolean;
  isCursorPagesMode(): boolean;
  /** Le total est inconnu : pas de « 1–20 sur 134 ». */
  hasKnownTotal(): boolean;
  /** Mode `cursor` : demande la suite, qui s'ajoute à ce qui est déjà lu. */
  loadMore(): void;
  setPage(n: number): void;
  nextPage(): void;
  previousPage(): void;
  setFilter(filters: Filter[]): void;
  getFilters(_includeHeaderFilters: boolean): Filter[];
  removeFilter(field: string, type: Filter['type'], value: any): void;
  setSort(field: string | null, dir: 'asc' | 'desc'): void;
  setGroupBy(field: string | null): void;
  refresh(): void;
  /** Repartir du début : la prochaine réponse remplace ce qui est affiché. */
  private _resetCursor;
  toggleRow(id: RowId): void;
  toggleAll(): void;
  clearSelection(): void;
  isAllPageSelected(): boolean;
  destroy(): void;
  private _scheduleUpdate;
  private _applyLocalFilter;
  /** Mode `cursor-pages` : d'où commence la page demandée. */
  private _pageCursor;
  private _fetchData;
}
interface IBaseCol {
  scope: string;
  col: ColMetaData<any>;
}
declare class BaseCol<T> {
  data: IBaseCol;
  model: TaGridData<any>;
  key(): string;
  inputLabel(): string;
  activeFilters(): Filter[];
  filterValues(): T[];
  constructor(data: IBaseCol, model: TaGridData<any>);
  getColConfig(): ColConfig;
  defaultFormatter(row: any): string;
  /** Valeur d'un critère telle que l'affiche son tag. */
  formatFilterValue(value: unknown): string;
  getInputForm(): InputBase<any> | null;
  formatInputForm(data: any): Filter | Filter[] | null;
}
declare class TaGridFilters {
  readonly scope: string;
  readonly table: TaTableState<any>;
  readonly preset: Preset[];
  /** Les critères ont changé hors des formulaires (effacement, tag retiré) : ceux-ci se reconstruisent. */
  readonly reset$: Subject<void>;
  private _debounceTimer;
  private _pending;
  constructor(scope: string, table: TaTableState<any>, preset?: Preset[]);
  get(): ActiveFilter[];
  apply(filters: Filter[]): void;
  /** Remplace les critères des seuls champs donnés : deux formulaires d'un même grid ne s'écrasent pas. */
  applyFields(fields: string[], filters: Filter[]): void;
  /** Immédiat, pour que les formulaires se reconstruisent sur les critères restants. */
  clear(fields?: string[]): void;
  remove(filter: Filter): void;
  destroy(): void;
}
export declare class TaGridData<T> {
  readonly scope: string;
  data(): T[];
  dataByGroup(): {
    key: string;
    data: T[];
  }[];
  isGroup(): boolean;
  /**
   * Champ de regroupement courant. Adossé à un signal : lu depuis un template,
   * il notifie les composants même sous un parent en OnPush.
   */
  groupBy(): keyof T | null;
  readonly rowClicked$: Subject<T>;
  table: TaTableState<T> | null;
  cols: {
    [index: string]: BaseCol<any>;
  };
  filters: TaGridFilters | null;
  readonly isReady$: BehaviorSubject<boolean>;
  readonly isDataReady$: BehaviorSubject<boolean>;
  private _tableSubs;
  readonly displayType: import("@angular/core").WritableSignal<ViewType>;
  private readonly _groupBy;
  readonly totalItems: import("@angular/core").WritableSignal<number>;
  constructor(scope: string);
  init(params: {
    colsMetaData: ColMetaData<T>[];
    data?: T[];
    services?: ITableStateServices<T>;
    initialFilter?: Filter[];
    preset?: Preset[];
    pagination?: PaginationMode;
    pageSize?: number;
  }): void;
  /**
   * L'instance survit au composant : `TaGridInstanceService` la garde par `gridId` et la rend à la
   * grille recréée sous le même id. On la remet donc à zéro sans fermer ses sujets — fermés, la
   * grille recréée n'était jamais « prête » et restait vide. Le regroupement et le total repartent
   * aussi de zéro : la table recréée n'en sait rien, la grille regrouperait sans que le serveur le fasse.
   */
  destroy(): void;
  setGroupBy(field: string): void;
  clearGroupBy(): void;
  switchView(type: ViewType): void;
  private _buildCols;
  private _factoryCols;
}
export declare class TaGridInstanceService {
  readonly grids: {
    [index: string]: TaGridData<any>;
  };
  constructor();
  create(key: string): void;
  get<T = any>(key: string, create?: boolean): TaGridData<T>;
  has(key: string): boolean;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaGridInstanceService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export declare class TaGridSessionService {
  private _filterData;
  private _openForms;
  setFilter(key: string, filter: Filter[]): void;
  getFilter(key: string): Filter[] | null;
  clearFilter(key: string): void;
  isFormOpen(key: string): boolean;
  setFormOpen(key: string, open: boolean): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaGridSessionService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
declare abstract class TaAbstractGridComponent<T> extends TaBaseComponent implements OnInit {
  gridId: import("@angular/core").InputSignal<string>;
  grid(): TaGridData<T>;
  isGroup(): boolean;
  data(): T[];
  dataByGroup(): {
    key: string;
    data: T[];
  }[];
  displayType(): import("@ta/features").ViewType;
  isReady$: Observable<boolean>;
  isDataReady$: Observable<boolean>;
  protected _grid: TaGridData<T>;
  private _dataService;
  constructor();
  ngOnInit(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaAbstractGridComponent<any>, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaAbstractGridComponent<any>, "ng-component", never, {
    "gridId": {
      "alias": "gridId";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class TaGridFormComponent extends TaAbstractGridComponent<unknown> {
  showTitle: import("@angular/core").InputSignal<boolean>;
  showReset: import("@angular/core").InputSignal<boolean>;
  /** Clé de traduction du titre du panneau. */
  title: import("@angular/core").InputSignal<string>;
  /** Affiche le nombre de résultats à côté du titre. */
  showResultCount: import("@angular/core").InputSignal<boolean>;
  /**
   * Affiche le regroupement dans le panneau. Désactivé par défaut : le
   * regroupement organise l'affichage, il est porté par `ta-grid-control`.
   */
  showGroup: import("@angular/core").InputSignal<boolean>;
  filtersForm: import("@angular/core").WritableSignal<InputBase<any>[]>;
  groupForm: import("@angular/core").WritableSignal<InputBase<any>[]>;
  private _formService;
  ngOnInit(): void;
  applyFilters(data: any): void;
  applyGroup(data: any): void;
  reset(): void;
  private _setFiltersForm;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaGridFormComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaGridFormComponent, "ta-grid-form", never, {
    "showTitle": {
      "alias": "showTitle";
      "required": false;
      "isSignal": true;
    };
    "showReset": {
      "alias": "showReset";
      "required": false;
      "isSignal": true;
    };
    "title": {
      "alias": "title";
      "required": false;
      "isSignal": true;
    };
    "showResultCount": {
      "alias": "showResultCount";
      "required": false;
      "isSignal": true;
    };
    "showGroup": {
      "alias": "showGroup";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class TaGridComponent<T extends {
  id: RowId;
}> extends TaAbstractGridComponent<T> {
  cardTemplate: import("@angular/core").InputSignal<TemplateRef<{
    items: T[];
    selectedIds: Set<RowId>;
  }>>;
  showSelection: import("@angular/core").InputSignal<boolean>;
  /** Hauteur de ligne : confortable par défaut, compacte pour les longues listes. */
  density: import("@angular/core").InputSignal<"comfortable" | "compact">;
  /** Ce que dit la grille quand elle ne ramène rien ; l'action se projette sur `[emptyAction]`. */
  emptyText: import("@angular/core").InputSignal<string>;
  emptySubtitle: import("@angular/core").InputSignal<string>;
  emptyIcon: import("@angular/core").InputSignal<string>;
  rowClicked: import("@angular/core").OutputEmitterRef<T>;
  selectionChanged: import("@angular/core").OutputEmitterRef<T[]>;
  constructor();
  visibleCols: Signal<ColConfig[]>;
  ngOnInit(): void;
  rows(): T[];
  sortField(): string | null;
  sortDir(): 'asc' | 'desc';
  isLoading(): boolean;
  errorMessage(): string;
  /** Largeur d'une ligne d'en-tête de groupe, colonne de sélection comprise. */
  colspan(): number;
  selectedIds(): Set<RowId>;
  isSelected(id: number): boolean;
  isAllPageSelected(): boolean;
  toggleRow(row: T): void;
  toggleAll(): void;
  /**
   * Libellé d'un groupe : `groupBy` produit des chaînes, on repasse par le
   * formatteur de la colonne pour retrouver dates et booléens lisibles.
   */
  groupLabel(value: string): string;
  getCellValue(row: T, key: string): any;
  onRowClick(row: T): void;
  onSort(col: ColConfig): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaGridComponent<any>, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaGridComponent<any>, "ta-grid", never, {
    "cardTemplate": {
      "alias": "cardTemplate";
      "required": true;
      "isSignal": true;
    };
    "showSelection": {
      "alias": "showSelection";
      "required": false;
      "isSignal": true;
    };
    "density": {
      "alias": "density";
      "required": false;
      "isSignal": true;
    };
    "emptyText": {
      "alias": "emptyText";
      "required": false;
      "isSignal": true;
    };
    "emptySubtitle": {
      "alias": "emptySubtitle";
      "required": false;
      "isSignal": true;
    };
    "emptyIcon": {
      "alias": "emptyIcon";
      "required": false;
      "isSignal": true;
    };
  }, {
    "rowClicked": "rowClicked";
    "selectionChanged": "selectionChanged";
  }, never, ["[emptyAction]"], true, never>;
}
export declare class TaGridHighlightFiltersComponent extends TaAbstractGridComponent<unknown> {
  showResultCount: import("@angular/core").InputSignal<boolean>;
  showReset: import("@angular/core").InputSignal<boolean>;
  highlightForm: import("@angular/core").WritableSignal<InputBase<any>[]>;
  private _formService;
  /** Lu sur les critères du grid : ceux restaurés à l'ouverture comptent aussi. */
  hasActiveFilters(): boolean;
  ngOnInit(): void;
  applyFilters(data: any): void;
  reset(): void;
  private _setHighlightForm;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaGridHighlightFiltersComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaGridHighlightFiltersComponent, "ta-grid-highlight-filters", never, {
    "showResultCount": {
      "alias": "showResultCount";
      "required": false;
      "isSignal": true;
    };
    "showReset": {
      "alias": "showReset";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class TaGridTagsComponent extends TaAbstractGridComponent<unknown> {
  /** À couper quand la page affiche déjà son propre décompte (`ta-grid-count`). */
  showResultCount: import("@angular/core").InputSignal<boolean>;
  group(): null;
  activeFilters(): import("@ta/features").ActiveFilter[];
  hasActiveFilters(): boolean;
  /** Clé de traduction du libellé d'un critère — le champ de recherche n'est pas une colonne. */
  labelKey(key: string): string;
  /**
   * Suffixe lisible du chip : « : Electronics », « ≥ 100 », « : « book » ».
   * L'opérateur n'apparaît que lorsqu'il porte du sens.
   */
  formatValue(filter: Filter): string;
  remove(filter: Filter): void;
  removeGroup(): void;
  clear(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaGridTagsComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaGridTagsComponent, "ta-grid-tags", never, {
    "showResultCount": {
      "alias": "showResultCount";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
/**
 * Panneau latéral des filtres. Un panneau plutôt qu'une modale : les critères
 * restent à côté de la liste, qui se met à jour pendant qu'on les règle.
 */
export declare class TaGridFiltersPanelComponent extends TaAbstractGridComponent<unknown> {
  closeEvent: import("@angular/core").OutputEmitterRef<void>;
  resultCount(): number;
  /** Ne touche qu'aux filtres : le regroupement se pilote depuis ta-grid-control. */
  reset(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaGridFiltersPanelComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaGridFiltersPanelComponent, "ta-grid-filters-panel", never, {}, {
    "closeEvent": "closeEvent";
  }, never, never, true, never>;
}
export declare class TaGridControlComponent extends TaAbstractGridComponent<any> implements OnInit {
  show: import("@angular/core").InputSignal<{
    switchView?: boolean;
    filters?: boolean;
    preset?: boolean;
    group?: boolean;
    sort?: boolean;
  }>;
  /** Masque les libellés textuels : ne restent que les icônes. */
  compact: import("@angular/core").InputSignal<boolean>;
  isFiltersOpen: import("@angular/core").WritableSignal<boolean>;
  /** Nombre de critères actifs, hors recherche globale — affiché sur le bouton Filtres. */
  /** Colonnes sur lesquelles un regroupement a du sens. */
  groupableCols(): {
    key: string;
    label: string;
  }[];
  hasGroupableCols(): boolean;
  /** Colonnes triables, pour les vues sans en-têtes (cartes). */
  sortableCols(): {
    key: string;
    label: string;
  }[];
  hasSortableCols(): boolean;
  activeSort(): string | null;
  activeSortDir(): 'asc' | 'desc';
  activeSortLabel(): string | null;
  activeGroup(): string | null;
  activeGroupLabel(): string | null;
  hasPresets(): boolean;
  activePresetName(): string | null;
  ngOnInit(): void;
  /** Nombre de critères actifs, hors recherche globale — affiché sur le bouton Filtres. */
  activeFiltersCount(): number;
  switchView(type: ViewType): void;
  openFilters(): void;
  setPreset(preset: Preset): void;
  /** Le choix fait, le menu se referme : resté ouvert, il masquait les premiers résultats. */
  chooseSort(key: string | null, panel: {
    close(): void;
  }): void;
  /** Rejouer le même critère inverse le sens. */
  setSort(key: string | null): void;
  /** Inverse le sens du tri en cours, sans changer de critère. */
  toggleSortDir(): void;
  setGroup(key: string | null): void;
  isPresetActive(preset: Preset): boolean;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaGridControlComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaGridControlComponent, "ta-grid-control", never, {
    "show": {
      "alias": "show";
      "required": false;
      "isSignal": true;
    };
    "compact": {
      "alias": "compact";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class TaGridSearchComponent extends TaAbstractGridComponent<any> {
  placeholder: import("@angular/core").InputSignal<string>;
  searchInput: InputTextBox<string>;
  valueChanged(value: string): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaGridSearchComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaGridSearchComponent, "ta-grid-search", never, {
    "placeholder": {
      "alias": "placeholder";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
/** Nombre de résultats de la liste, affiché au-dessus des résultats. */
export declare class TaGridCountComponent extends TaAbstractGridComponent<unknown> {
  /** Clé de traduction pluralisée du décompte (résultats par défaut). */
  label: import("@angular/core").InputSignal<string>;
  total(): number;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaGridCountComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaGridCountComponent, "ta-grid-count", never, {
    "label": {
      "alias": "label";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class TaGridContainerComponent<T = unknown> extends TaAbstractGridComponent<T> {
  initialData: import("@angular/core").InputSignal<T[] | undefined>;
  model: import("@angular/core").InputSignal<string>;
  colsMetaData: import("@angular/core").InputSignal<ColMetaData<T>[]>;
  preset: import("@angular/core").InputSignal<Preset[] | undefined>;
  /** Critères de départ, quand la session n'en a pas retenu pour ce grid. */
  initialFilter: import("@angular/core").InputSignal<Filter[]>;
  /** Source de données maison, quand la grille ne lit pas un modèle du serveur. */
  dataService: import("@angular/core").InputSignal<ITableStateServices<T> | undefined>;
  /** `cursor` pour une source qui ne sait pas compter : le « voir plus » remplace les numéros de page. */
  pagination: import("@angular/core").InputSignal<PaginationMode>;
  pageSize: import("@angular/core").InputSignal<number | undefined>;
  private _session;
  private _service;
  private _injector;
  ngOnInit(): void;
  ngOnDestroy(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaGridContainerComponent<any>, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaGridContainerComponent<any>, "ta-grid-container", never, {
    "initialData": {
      "alias": "initialData";
      "required": false;
      "isSignal": true;
    };
    "model": {
      "alias": "model";
      "required": false;
      "isSignal": true;
    };
    "colsMetaData": {
      "alias": "colsMetaData";
      "required": false;
      "isSignal": true;
    };
    "preset": {
      "alias": "preset";
      "required": false;
      "isSignal": true;
    };
    "initialFilter": {
      "alias": "initialFilter";
      "required": false;
      "isSignal": true;
    };
    "dataService": {
      "alias": "dataService";
      "required": false;
      "isSignal": true;
    };
    "pagination": {
      "alias": "pagination";
      "required": false;
      "isSignal": true;
    };
    "pageSize": {
      "alias": "pageSize";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, ["*"], true, never>;
}
export { ITableStateServices as IDataService, TaGridFiltersPanelComponent as TaGridFiltersPanel };