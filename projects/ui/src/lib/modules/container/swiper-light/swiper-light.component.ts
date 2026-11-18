import { AsyncPipe, NgClass, NgTemplateOutlet } from '@angular/common';
import { Component, OnInit, TemplateRef, inject, input, signal } from '@angular/core';

import { TaDeviceInfoService } from '@ta/capacitor';
import { TaBaseComponent } from '@ta/utils';

@Component({
  selector: 'ta-swiper-light',
  templateUrl: './swiper-light.component.html',
  styleUrl: './swiper-light.component.scss',
  imports: [NgClass, NgTemplateOutlet, AsyncPipe],
})
export class SwiperLightComponent extends TaBaseComponent implements OnInit {
  items = input.required<any[]>();

  template = input.required<TemplateRef<any>>();

  swiperClasses = input<string>('g-space-sm');

  containerClasses = input<string | undefined>(undefined);

  forced = input<boolean>(false);

  public readonly classes = signal('');

  private _deviceInfoService = inject(TaDeviceInfoService);

  constructor() {
    super();
  }

  ngOnInit() {
    if (this.forced()) {
      this.classes.set(`items ${this.swiperClasses() ?? ''}`);
    } else {
      this._registerSubscription(
        this._deviceInfoService.os$.subscribe(os => {
          this.classes.set(
            this._deviceInfoService.isMobileOs(os)
            ? `items ${this.swiperClasses() ?? ''}`
            : (this.containerClasses() ?? '')
          );
        })
      );
    }
  }

  public track = (_: any, item: any) => {
    if (Object.prototype.hasOwnProperty.call(item, 'id')) {
      return this.trackById(_, item);
    }
    if (Object.prototype.hasOwnProperty.call(item, 'key')) {
      return this.trackByKey(_, item);
    }
    return item;
  };
}
