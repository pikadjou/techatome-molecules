import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';

import { ENotificationCode, getTypeClass } from '../../../enum';

@Component({
  selector: 'ta-toast',
  templateUrl: './toast.component.html',
  styleUrl: './toast.component.scss',
  imports: [NgClass],
})
export class ToastComponent {
  code = input<ENotificationCode>(ENotificationCode.information);

  readonly getTypeClass = getTypeClass;
}
