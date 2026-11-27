/**
 * Generated bundle index. Do not edit.
 */
import * as i0 from "@angular/core";
import { AfterViewInit, ElementRef, InputSignal, OnDestroy, SimpleChanges } from "@angular/core";
import { ChartConfiguration, ChartDataset, ChartType, DefaultDataPoint } from "chart.js";
import Chart from "chart.js/auto";
declare abstract class BaseChartComponent<TType extends ChartType = ChartType, TData = DefaultDataPoint<TType>, TLabel = unknown> implements AfterViewInit, OnDestroy {
  labels: InputSignal<TLabel[]>;
  datasets: InputSignal<ChartDataset<keyof import("chart.js").ChartTypeRegistry, TData>[]>;
  chartOptions: InputSignal<ChartConfiguration['options']>;
  chartHeight: InputSignal<number | undefined>;
  chartCanvas: import("@angular/core").Signal<ElementRef<HTMLCanvasElement>>;
  type: TType;
  chart: Chart<ChartType, TData, TLabel> | null;
  constructor();
  ngAfterViewInit(): void;
  ngOnDestroy(): void;
  ngOnChanges(changes: SimpleChanges): void;
  createChart(): void;
  refreshChart(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<BaseChartComponent<any, any, any>, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BaseChartComponent<any, any, any>, "ng-component", never, {
    "labels": {
      "alias": "labels";
      "required": true;
      "isSignal": true;
    };
    "datasets": {
      "alias": "datasets";
      "required": true;
      "isSignal": true;
    };
    "chartOptions": {
      "alias": "chartOptions";
      "required": false;
      "isSignal": true;
    };
    "chartHeight": {
      "alias": "chartHeight";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class TaChartBarComponent extends BaseChartComponent<'bar'> {
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<TaChartBarComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaChartBarComponent, "ta-bar-chart", never, {}, {}, never, never, true, never>;
}
export declare class TaChartLineComponent extends BaseChartComponent<'line'> {
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<TaChartLineComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaChartLineComponent, "ta-line-chart", never, {}, {}, never, never, true, never>;
}
export declare class TaChartDoughnutComponent extends BaseChartComponent<'doughnut'> {
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<TaChartDoughnutComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaChartDoughnutComponent, "ta-doughnut-chart", never, {}, {}, never, never, true, never>;
}
export declare class TaChartMixedComponent extends BaseChartComponent<'scatter'> {
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<TaChartMixedComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaChartMixedComponent, "ta-mixed-chart", never, {}, {}, never, never, true, never>;
}
export declare class TaChartPieComponent extends BaseChartComponent<'pie'> {
  radius: import("@angular/core").InputSignal<number | undefined>;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<TaChartPieComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaChartPieComponent, "ta-pie-chart", never, {
    "radius": {
      "alias": "radius";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export interface ColorPalette {
  blue900: string;
  blue800: string;
  blue700: string;
  blue600: string;
  blue500: string;
  blue400: string;
  blue300: string;
  blue200: string;
  blue100: string;
  blue50: string;
  success: string;
  danger: string;
  warning: string;
  info: string;
  light: string;
  dark: string;
  white: string;
  black: string;
}
export declare const ChartColors: ColorPalette;
export type ChartColorKey = keyof typeof ChartColors;
export {};