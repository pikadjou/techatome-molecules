import { CUSTOM_ELEMENTS_SCHEMA, Component, ViewEncapsulation } from '@angular/core';

import { Observable } from 'rxjs';

export interface SwiperData {
  visible$: Observable<boolean>;
  key: string;
}

@Component({
  selector: 'ta-swiper',
  templateUrl: './swiper.component.html',
  styleUrl: './swiper.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  encapsulation: ViewEncapsulation.None,
  imports: [],
})
export class SwiperComponent {}
