import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TranslateFakeLoader, TranslateLoader, TranslateModule } from '@ngx-translate/core';

import { EmptyComponent } from '@lib/ui/modules/container/empty/empty.component';

describe('EmptyComponent', () => {
  let component: EmptyComponent;
  let fixture: ComponentFixture<EmptyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: TranslateFakeLoader },
        }),
        EmptyComponent,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(EmptyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should default isEmpty to true', () => {
    expect(component.isEmpty()).toBe(true);
  });

  it('should default isLight to true', () => {
    expect(component.isLight()).toBe(true);
  });

  it('should default showMessage to true', () => {
    expect(component.showMessage()).toBe(true);
  });

  it('should default text to empty message key', () => {
    expect(component.text()).toBe('ui.container.empty.title');
  });

  it('should default variant to filled', () => {
    expect(component.variant()).toBe('filled');
  });

  it('should default emptyIcon to sentiment_dissatisfied', () => {
    expect(component.emptyIcon()).toBe('sentiment_dissatisfied');
  });

  it('should default iconSize to xl', () => {
    expect(component.iconSize()).toBe('xl');
  });

  it('should accept isEmpty false', () => {
    fixture.componentRef.setInput('isEmpty', false);
    fixture.detectChanges();
    expect(component.isEmpty()).toBe(false);
  });

  it('should accept a custom text', () => {
    fixture.componentRef.setInput('text', 'custom.empty');
    fixture.detectChanges();
    expect(component.text()).toBe('custom.empty');
  });

  it('should accept a custom icon', () => {
    fixture.componentRef.setInput('emptyIcon', 'search');
    fixture.detectChanges();
    expect(component.emptyIcon()).toBe('search');
  });

  it('should accept a custom variant', () => {
    fixture.componentRef.setInput('variant', 'dashed');
    fixture.detectChanges();
    expect(component.variant()).toBe('dashed');
  });
});
