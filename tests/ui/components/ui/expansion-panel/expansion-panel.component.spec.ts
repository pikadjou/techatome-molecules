import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { TranslateFakeLoader, TranslateLoader, TranslateModule } from '@ngx-translate/core';

import { TaExpansionPanelComponent } from '@lib/ui/components/ui/expansion-panel/expansion-panel.component';

describe('TaExpansionPanelComponent', () => {
  let component: TaExpansionPanelComponent;
  let fixture: ComponentFixture<TaExpansionPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        NoopAnimationsModule,
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: TranslateFakeLoader },
        }),
        TaExpansionPanelComponent,
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(TaExpansionPanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should default templates to empty array', () => {
    expect(component.templates()).toEqual([]);
  });
});

@Component({
  imports: [TaExpansionPanelComponent],
  template: `
    <ng-template #title let-name="name">Titre {{ name }}</ng-template>
    <ng-template #content let-name="name">Contenu {{ name }}</ng-template>
    <ta-expansion-panel [templates]="[{ title, content, context: { name: 'A' } }]"></ta-expansion-panel>
  `,
})
class HostComponent {}

describe('TaExpansionPanelComponent — rendu des templates', () => {
  let fixture: ComponentFixture<HostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoopAnimationsModule, HostComponent],
      providers: [provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  // Sans NgTemplateOutlet dans les imports, le panneau s'affichait vide (NG0303).
  it('rend le titre et le contenu fournis, avec leur contexte', () => {
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';

    expect(text).toContain('Titre A');
    expect(text).toContain('Contenu A');
  });
});
