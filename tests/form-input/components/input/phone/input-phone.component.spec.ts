import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Renderer2 } from '@angular/core';

import { TranslateFakeLoader, TranslateLoader, TranslateModule } from '@ngx-translate/core';

import { InputPhone } from '@ta/form-model';

import { InputPhoneComponent } from '@lib/form-input/components/input/phone/input-phone.component';

/** Laisse passer l'initialisation différée (micro-tâche) du champ. */
const settle = () => new Promise<void>(resolve => setTimeout(resolve));

describe('InputPhoneComponent', () => {
  let component: InputPhoneComponent;
  let fixture: ComponentFixture<InputPhoneComponent>;
  let inputModel: InputPhone;

  const host = () => fixture.nativeElement as HTMLElement;

  beforeEach(async () => {
    inputModel = new InputPhone({ key: 'phone', label: 'Phone' });
    inputModel.createFormControl();

    await TestBed.configureTestingModule({
      imports: [
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: TranslateFakeLoader },
        }),
        InputPhoneComponent,
      ],
      providers: [Renderer2],
    }).compileComponents();

    fixture = TestBed.createComponent(InputPhoneComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('input', inputModel);
    fixture.detectChanges();
  });

  afterEach(() => {
    inputModel.destroy();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have phone input model', () => {
    expect(component.input()).toBe(inputModel);
    expect(component.input().controlType).toBe('phone');
  });

  it('should have tel type', () => {
    expect(component.input().type).toBe('tel');
  });

  describe('stylesheet', () => {
    it('should not ask any stylesheet to a CDN', async () => {
      await settle();
      const links = Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]'));
      expect(links.filter(link => /^https?:\/\/(?!localhost)/.test(link.getAttribute('href') ?? ''))).toEqual([]);
      expect(document.getElementById('intl-tel-input-css')).toBeNull();
    });

    // La feuille d'intl-tel-input est embarquée dans celle du composant : ses règles s'appliquent
    // au DOM que la bibliothèque monte autour du champ.
    it('should style the country selector with the embedded stylesheet', async () => {
      await settle();
      const wrapper = host().querySelector<HTMLElement>('.iti');
      expect(wrapper).not.toBeNull();
      expect(getComputedStyle(wrapper!).position).toBe('relative');
      expect(getComputedStyle(host().querySelector<HTMLElement>('.iti__country-container')!).position).toBe('absolute');
    });

    it('should serve the flags from the application, not from a CDN', async () => {
      await settle();
      const flags = getComputedStyle(document.documentElement).getPropertyValue('--iti-path-flags-1x');
      expect(flags).toContain('url(');
      expect(flags).not.toMatch(/https?:\/\/(?!localhost)/);
    });
  });

  describe('lifecycle', () => {
    it('should mount the country selector and validate the control once initialised', async () => {
      await settle();
      expect(host().querySelector('.iti')).not.toBeNull();
      expect(inputModel.formControl?.validator).not.toBeNull();
    });

    // Écran quitté aussitôt ouvert : l'initialisation différée ne doit plus rien monter.
    it('should not initialise once destroyed', async () => {
      // Champ créé puis détruit dans le même tour : l'initialisation différée n'a pas encore eu lieu.
      const model = new InputPhone({ key: 'other-phone', value: '+3224567890' });
      model.createFormControl();
      const quick = TestBed.createComponent(InputPhoneComponent);
      quick.componentRef.setInput('input', model);
      quick.detectChanges();
      const field = (quick.nativeElement as HTMLElement).querySelector<HTMLInputElement>('input[type="tel"]')!;
      // Elle part dans une micro-tâche : une erreur y passerait inaperçue du test.
      let failure: unknown;
      let initialised = false;
      const init = (quick.componentInstance as any)._initPhoneInput.bind(quick.componentInstance);
      spyOn<any>(quick.componentInstance, '_initPhoneInput').and.callFake(() => {
        initialised = true;
        try {
          init();
        } catch (error) {
          failure = error;
        }
      });
      expect(field.closest('.iti')).toBeNull();
      quick.destroy();
      await settle();
      expect(initialised).toBeTrue();
      expect(failure).toBeUndefined();
      expect(field.closest('.iti')).toBeNull();
      expect(model.formControl?.validator).toBeNull();
      expect(quick.componentInstance.isReady()).toBeFalse();
      model.destroy();
    });

    it('should clean up when destroyed after initialisation', async () => {
      await settle();
      const field = host().querySelector<HTMLInputElement>('input[type="tel"]')!;
      expect(field.closest('.iti')).not.toBeNull();
      fixture.destroy();
      await settle();
      expect(field.closest('.iti')).toBeNull();
      expect(inputModel.formControl?.validator).toBeNull();
    });
  });
});
