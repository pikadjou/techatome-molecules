import { Component, ElementRef, input, viewChild, signal } from '@angular/core';

import { TranslateModule } from '@ngx-translate/core';

import { TaTranslationUI } from '../../../translation.service';

@Component({
  selector: 'ta-expandable-text',
  templateUrl: './expandable-text.component.html',
  styleUrl: './expandable-text.component.scss',
  imports: [TranslateModule],
})
export class ExpandableTextComponent {
  height = input<number>(100);

  public readonly showFullText = signal(false);
  public showButton: boolean = true;

  private readonly _myText = viewChild<ElementRef<HTMLDivElement>>('myText');

  constructor() {
    TaTranslationUI.getInstance();
  }

  get textHeight() {
    const text = this._myText();
    if (text && text.nativeElement.offsetHeight < this.height()) {
      return 'auto';
    }
    if (this.showFullText()) {
      return 'auto';
    }
    return `${this.height()}px`;
  }

  get hasFixedHeight() {
    return this.textHeight != 'auto';
  }

  get hasTooBigText() {
    const text = this._myText();
    return text ? text.nativeElement.offsetHeight > this.height() : true;
  }

  toggleText() {
    this.showFullText.update(shown => !shown);
  }
}
