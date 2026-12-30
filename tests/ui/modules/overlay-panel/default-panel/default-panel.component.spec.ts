import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaDefaultPanelComponent } from '@lib/ui/modules/overlay-panel/default-panel/default-panel.component';
import { MENU_MAX_HEIGHT, MENU_TEMPLATE } from '@lib/ui/modules/overlay-panel/overlay.service';

describe('TaDefaultPanelComponent', () => {
  let component: TaDefaultPanelComponent;
  let fixture: ComponentFixture<TaDefaultPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaDefaultPanelComponent],
      providers: [
        { provide: MENU_TEMPLATE, useValue: null },
        { provide: MENU_MAX_HEIGHT, useValue: 300 },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TaDefaultPanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should default template input to undefined', () => {
    expect(component.template()).toBeUndefined();
  });

  it('should inject MENU_MAX_HEIGHT', () => {
    expect(component.maxHeight).toBe(300);
  });

  describe('panel colors', () => {
    const root = document.documentElement;
    const tokens = ['--ta-neutral-white', '--ta-components-popover-background', '--ta-components-popover-color'];
    const panelStyle = () => getComputedStyle((fixture.nativeElement as HTMLElement).querySelector('.menu-panel')!);

    beforeEach(() => {
      root.style.setProperty('--ta-neutral-white', 'rgb(255, 255, 255)');
      (fixture.nativeElement as HTMLElement).parentElement!.style.color = 'rgb(31, 34, 69)';
    });

    afterEach(() => {
      tokens.forEach(token => root.style.removeProperty(token));
      (fixture.nativeElement as HTMLElement).parentElement!.style.removeProperty('color');
    });

    // Rendu historique : aucun thème ne définit les jetons du popover.
    it('should keep the neutral white background and the inherited color without popover tokens', () => {
      expect(panelStyle().backgroundColor).toBe('rgb(255, 255, 255)');
      expect(panelStyle().color).toBe('rgb(31, 34, 69)');
    });

    // Thème sombre : `neutral.white` et la couleur de texte héritée sont la même teinte claire.
    it('should apply the popover tokens when the theme defines them', () => {
      root.style.setProperty('--ta-neutral-white', 'rgb(241, 244, 249)');
      (fixture.nativeElement as HTMLElement).parentElement!.style.color = 'rgb(241, 244, 249)';
      root.style.setProperty('--ta-components-popover-background', 'rgb(36, 48, 74)');
      root.style.setProperty('--ta-components-popover-color', 'rgb(241, 244, 249)');
      expect(panelStyle().backgroundColor).toBe('rgb(36, 48, 74)');
      expect(panelStyle().color).toBe('rgb(241, 244, 249)');
    });

    it('should follow the popover color even when the inherited color differs', () => {
      root.style.setProperty('--ta-components-popover-color', 'rgb(10, 20, 30)');
      expect(panelStyle().color).toBe('rgb(10, 20, 30)');
    });
  });
});
