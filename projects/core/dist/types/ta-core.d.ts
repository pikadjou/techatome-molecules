/**
 * Generated bundle index. Do not edit.
 */
import { Observable, Subject } from "rxjs";
import { InputBase, InputTextBox } from "@ta/form-model";
import { TaBaseComponent } from "@ta/utils";
import * as i0 from "@angular/core";
import { AfterViewInit, ElementRef, InjectionToken, OnInit, Provider, TemplateRef } from "@angular/core";
import { MatMenuTrigger } from "@angular/material/menu";
import { GoogleMap, MapInfoWindow, MapMarker } from "@angular/google-maps";
import { GoogleTagManagerService as TaGoogleTagManagerService } from "@edumetz16/angular-google-tag-manager";
import { TaSizes } from "@ta/styles";
export type ActiveFilterTag = {
  id: string;
  name: string;
};
export declare class FiltersContainerComponent extends TaBaseComponent {
  form: import("@angular/core").InputSignal<InputBase<any>[]>;
  activeFilter: import("@angular/core").InputSignal<ActiveFilterTag[]>;
  filtersSelected: import("@angular/core").OutputEmitterRef<any>;
  removedFilter: import("@angular/core").OutputEmitterRef<ActiveFilterTag>;
  readonly isFilterOpen: import("@angular/core").WritableSignal<boolean>;
  askValidation$: Subject<null>;
  constructor();
  toggleFilter(): void;
  apply(data: any): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<FiltersContainerComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FiltersContainerComponent, "ta-filters-container", never, {
    "form": {
      "alias": "form";
      "required": false;
      "isSignal": true;
    };
    "activeFilter": {
      "alias": "activeFilter";
      "required": false;
      "isSignal": true;
    };
  }, {
    "filtersSelected": "filtersSelected";
    "removedFilter": "removedFilter";
  }, never, ["*"], true, never>;
}
export declare class FilterContainerComponent extends TaBaseComponent implements OnInit {
  form: import("@angular/core").InputSignal<InputBase<any>[]>;
  filtersSelected: import("@angular/core").OutputEmitterRef<any>;
  isFilterOpen: boolean;
  askValidation$: Subject<null>;
  askClear$: Subject<null>;
  constructor();
  ngOnInit(): void;
  apply(data: any): void;
  clear(): void;
  validate(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<FilterContainerComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FilterContainerComponent, "ta-filter-container", never, {
    "form": {
      "alias": "form";
      "required": false;
      "isSignal": true;
    };
  }, {
    "filtersSelected": "filtersSelected";
  }, never, never, true, never>;
}
export declare class FilterDisplayerComponent extends TaBaseComponent {
  form: import("@angular/core").InputSignal<InputBase<any>[]>;
  iconType: import("@angular/core").InputSignal<string>;
  container: import("@angular/core").InputSignal<"button" | "link">;
  filtersSelected: import("@angular/core").OutputEmitterRef<any>;
  filterTemplate: import("@angular/core").Signal<TemplateRef<void>>;
  readonly isFilterOpen: import("@angular/core").WritableSignal<boolean>;
  readonly mobileDetection: boolean;
  private _setFilterOpen;
  private _bottomSheet;
  constructor();
  selected(filters: any): void;
  open(): void;
  close(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<FilterDisplayerComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FilterDisplayerComponent, "ta-filter-displayer", never, {
    "form": {
      "alias": "form";
      "required": false;
      "isSignal": true;
    };
    "iconType": {
      "alias": "iconType";
      "required": false;
      "isSignal": true;
    };
    "container": {
      "alias": "container";
      "required": false;
      "isSignal": true;
    };
  }, {
    "filtersSelected": "filtersSelected";
  }, never, never, true, never>;
}
export declare class FiltersTagComponent extends TaBaseComponent {
  activeFilter: import("@angular/core").InputSignal<ActiveFilterTag[]>;
  removedFilter: import("@angular/core").OutputEmitterRef<ActiveFilterTag>;
  constructor();
  remove(filter: ActiveFilterTag): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<FiltersTagComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FiltersTagComponent, "ta-filters-tag", never, {
    "activeFilter": {
      "alias": "activeFilter";
      "required": false;
      "isSignal": true;
    };
  }, {
    "removedFilter": "removedFilter";
  }, never, never, true, never>;
}
export declare class SearchDisplayerComponent extends TaBaseComponent {
  container: import("@angular/core").InputSignal<"button" | "link">;
  placeholder: import("@angular/core").InputSignal<string>;
  searchHistory: import("@angular/core").InputSignal<{
    type: string;
  } | undefined>;
  valueCompleted: import("@angular/core").OutputEmitterRef<any>;
  searchTemplate: import("@angular/core").Signal<TemplateRef<void>>;
  readonly mobileDetection: boolean;
  private _bottomSheet;
  constructor();
  openDialog(): void;
  action(result: any): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<SearchDisplayerComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SearchDisplayerComponent, "ta-search-displayer", never, {
    "container": {
      "alias": "container";
      "required": false;
      "isSignal": true;
    };
    "placeholder": {
      "alias": "placeholder";
      "required": false;
      "isSignal": true;
    };
    "searchHistory": {
      "alias": "searchHistory";
      "required": false;
      "isSignal": true;
    };
  }, {
    "valueCompleted": "valueCompleted";
  }, never, never, true, never>;
}
export declare class SearchHistoryDisplayerComponent {
  searchHistory: import("@angular/core").InputSignal<{
    type: string;
  } | undefined>;
  placeholder: import("@angular/core").InputSignal<string>;
  isDropDown: import("@angular/core").InputSignal<boolean>;
  valueCompleted: import("@angular/core").OutputEmitterRef<any>;
  searchField: import("@angular/core").Signal<ElementRef<any> | undefined>;
  searchTrigger: import("@angular/core").Signal<MatMenuTrigger | undefined>;
  get searchFieldWidth(): any;
  get listRecentSearches(): string[] | null;
  input: InputTextBox<string>;
  searchCompleted(search: string): void;
  private _getFromLocalStorage;
  private _saveInLocalStorage;
  private orderAndSelect;
  static ɵfac: i0.ɵɵFactoryDeclaration<SearchHistoryDisplayerComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SearchHistoryDisplayerComponent, "ta-search-history-displayer", never, {
    "searchHistory": {
      "alias": "searchHistory";
      "required": false;
      "isSignal": true;
    };
    "placeholder": {
      "alias": "placeholder";
      "required": false;
      "isSignal": true;
    };
    "isDropDown": {
      "alias": "isDropDown";
      "required": false;
      "isSignal": true;
    };
  }, {
    "valueCompleted": "valueCompleted";
  }, never, never, true, never>;
}
export interface TaGoogleMapsConfig {
  /** Clé d'API Google Maps, fournie par l'application hôte. */
  apiKey: string;
  /** Bibliothèques Google Maps à charger (places et geometry par défaut). */
  libraries?: string[];
}
export declare const TA_GOOGLE_MAPS_CONFIG: InjectionToken<TaGoogleMapsConfig>;
declare class TaGoogleMapsLoaderService {
  private readonly _config;
  get apiKey(): string;
  load$(): Observable<void>;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaGoogleMapsLoaderService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export declare function initializeGoogleMaps(loader: TaGoogleMapsLoaderService): () => Observable<void>;
export declare const provideGoogleMaps: (config: TaGoogleMapsConfig) => Provider;
export interface TaMapMarker {
  position: google.maps.LatLngLiteral;
  title: string;
}
export interface TaMapRouteStep {
  instruction: string;
  distance: number;
  duration: string;
}
export interface TaMapRouteSummary {
  distanceKm: string;
  duration: string;
}
export declare class MapComponent extends TaBaseComponent implements AfterViewInit {
  /** Points affichés sur la carte, regroupés automatiquement. */
  markers: import("@angular/core").InputSignal<TaMapMarker[]>;
  /** Étapes de l'itinéraire à tracer (au moins deux points). */
  routePoints: import("@angular/core").InputSignal<google.maps.LatLngLiteral[]>;
  options: import("@angular/core").InputSignal<google.maps.MapOptions>;
  readonly infoWindow: import("@angular/core").Signal<MapInfoWindow | undefined>;
  readonly map: import("@angular/core").Signal<GoogleMap | undefined>;
  readonly mapMarkers: import("@angular/core").Signal<readonly MapMarker[]>;
  readonly markerOptions: import("@angular/core").Signal<{
    options: {
      animation: google.maps.Animation;
      icon: {
        path: google.maps.SymbolPath;
        scale: number;
        fillColor: string;
        fillOpacity: number;
        strokeWeight: number;
        strokeColor: string;
      };
    };
    position: google.maps.LatLngLiteral;
    title: string;
  }[]>;
  readonly routeSummary: import("@angular/core").WritableSignal<TaMapRouteSummary | null>;
  readonly routeDetails: import("@angular/core").WritableSignal<TaMapRouteStep[]>;
  readonly selectedMarker: import("@angular/core").WritableSignal<google.maps.Marker | null>;
  private readonly _http;
  private readonly _config;
  private _directionsRenderer;
  constructor();
  ngAfterViewInit(): void;
  openInfoWindow(mapMarker: MapMarker): void;
  renderRoute(): void;
  renderRouteWithRoutesApi(): void;
  parseDuration(isoDuration: string): string;
  static ɵfac: i0.ɵɵFactoryDeclaration<MapComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MapComponent, "ta-google-maps", never, {
    "markers": {
      "alias": "markers";
      "required": false;
      "isSignal": true;
    };
    "routePoints": {
      "alias": "routePoints";
      "required": false;
      "isSignal": true;
    };
    "options": {
      "alias": "options";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export interface IGTMConfig {
  gtmId: string;
  enabled?: boolean;
}
export declare const provideGTM: (config: IGTMConfig) => Provider;
export declare class TextToClipboardComponent extends TaBaseComponent {
  value: import("@angular/core").InputSignal<string>;
  iconSize: import("@angular/core").InputSignal<TaSizes>;
  protected _notificationService: import("@ta/notification").TaNotificationService;
  copyContent: () => Promise<void>;
  static ɵfac: i0.ɵɵFactoryDeclaration<TextToClipboardComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TextToClipboardComponent, "ta-text-to-clipboard", never, {
    "value": {
      "alias": "value";
      "required": true;
      "isSignal": true;
    };
    "iconSize": {
      "alias": "iconSize";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export { TaGoogleTagManagerService };