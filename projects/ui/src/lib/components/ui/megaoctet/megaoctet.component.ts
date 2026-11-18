import { Component, input, computed } from '@angular/core';

import { TranslateModule } from '@ngx-translate/core';

import { FontIconComponent } from '@ta/icons';
import { octetsToMo, roundToDecimal } from '@ta/utils';

import { TaTranslationUI } from '../../../translation.service';

@Component({
  selector: 'ta-megaoctet',
  templateUrl: './megaoctet.component.html',
  styleUrl: './megaoctet.component.scss',
  imports: [FontIconComponent, TranslateModule],
})
export class MegaoctetComponent {
  octet = input.required<number>();

  icon = input<boolean>(false);

  constructor() {
    TaTranslationUI.getInstance();
  }

  readonly megaoctet = computed(() => roundToDecimal(octetsToMo(this.octet()), 2));
}
