import { TestBed } from '@angular/core/testing';

import { TranslateFakeLoader, TranslateLoader, TranslateModule } from '@ngx-translate/core';

import { NotificationInlineComponent } from '@lib/notification/components/popup/inline/notification-inline.component';

describe('NotificationInlineComponent — code d’erreur', () => {
  const create = (reference: string) => {
    TestBed.configureTestingModule({
      imports: [
        TranslateModule.forRoot({ loader: { provide: TranslateLoader, useClass: TranslateFakeLoader } }),
        NotificationInlineComponent,
      ],
    }).overrideComponent(NotificationInlineComponent, { set: { imports: [TranslateModule], template: '<div></div>' } });
    const fixture = TestBed.createComponent(NotificationInlineComponent);
    fixture.componentRef.setInput('reference', reference);
    fixture.detectChanges();
    return fixture.componentInstance;
  };

  it('raccourcit l’affichage d’un code long', () => {
    expect(create('4bf92f3577b34da6a3ce929d0e0e4736').shortReference()).toBe('4bf92f35…');
  });

  it('affiche en entier un code court', () => {
    expect(create('abc123').shortReference()).toBe('abc123');
  });

  it('copie le code entier, pas sa version raccourcie', async () => {
    const component = create('4bf92f3577b34da6a3ce929d0e0e4736');
    const write = spyOn(navigator.clipboard, 'writeText').and.resolveTo();
    await component.copyReference();
    expect(write).toHaveBeenCalledOnceWith('4bf92f3577b34da6a3ce929d0e0e4736');
    expect(component.referenceCopied()).toBeTrue();
  });

  it('ne prétend pas avoir copié quand le presse-papiers refuse', async () => {
    const component = create('abc123');
    spyOn(navigator.clipboard, 'writeText').and.rejectWith(new Error('refusé'));
    await component.copyReference();
    expect(component.referenceCopied()).toBeFalse();
  });
});
