import { Component, input } from '@angular/core';

import { BaseChartComponent } from './base-chart/base-chart.component';

@Component({
  selector: 'ta-pie-chart',
  templateUrl: './base-chart/base-chart.component.html',
  styleUrl: './base-chart/base-chart.component.scss',
  imports: [],
})
export class TaChartPieComponent extends BaseChartComponent<'pie'> {
  radius = input<number>();

  constructor() {
    super();

    this.type = 'pie';
  }
}
