import { NgClass } from '@angular/common';
import { Component, input, signal } from '@angular/core';

import { FontIconComponent, LocalIconComponent } from '@ta/icons';
import { getFontIcon, isFontIcon, isLocalIcon } from '@ta/icons';

import { ActionButtonData } from './action-button-data';

@Component({
  selector: 'ta-action-button',
  templateUrl: './action-button.component.html',
  styleUrl: './action-button.component.scss',
  imports: [NgClass, FontIconComponent, LocalIconComponent],
})
export class ActionButtonComponent {
  /**
   * List of action available
   */
  actions = input.required<ActionButtonData[]>();

  public isFontIcon(action: ActionButtonData): boolean {
    return isFontIcon(action.icon);
  }

  public getFontIcon(action: ActionButtonData): string {
    return getFontIcon(action.icon);
  }

  public isLocalIcon(action: ActionButtonData): boolean {
    return isLocalIcon(action.icon);
  }

  public readonly isOpen = signal(false);

  public openBullet(): void {
    if (this.actions().length === 0) {
      return;
    }
    if (this.actions().length > 1) {
      // more than one feature, we open all options
      this.isOpen.update(open => !open);
      return;
    }

    const action: ActionButtonData = this.actions()[0];
    action.callback();
  }
}
