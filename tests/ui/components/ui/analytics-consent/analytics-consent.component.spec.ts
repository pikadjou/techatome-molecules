import { DOCUMENT } from '@angular/common';
import { Type } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TranslateFakeLoader, TranslateLoader, TranslateModule } from '@ngx-translate/core';

import {
  TA_ANALYTICS_CONSENT_KEY,
  TA_ANALYTICS_INTERNAL_KEY,
  TA_ANALYTICS_LOADER,
  TaAnalyticsService,
  provideAnalytics,
} from '@ta/utils';

import { AnalyticsConsentBannerComponent } from '@lib/ui/components/ui/analytics-consent/analytics-consent-banner.component';
import { AnalyticsConsentSettingComponent } from '@lib/ui/components/ui/analytics-consent/analytics-consent-setting.component';

describe('Consentement à la mesure d’usage', () => {
  let loader: jasmine.Spy;

  const create = <T>(component: Type<T>, key = 'phc_test'): ComponentFixture<T> => {
    TestBed.configureTestingModule({
      imports: [
        TranslateModule.forRoot({ loader: { provide: TranslateLoader, useClass: TranslateFakeLoader } }),
        component,
      ],
      providers: [provideAnalytics({ app: 'test', key }), { provide: TA_ANALYTICS_LOADER, useValue: loader }],
    });
    const fixture = TestBed.createComponent(component);
    fixture.detectChanges();
    return fixture;
  };
  const buttons = (fixture: ComponentFixture<unknown>): HTMLElement[] =>
    Array.from(fixture.nativeElement.querySelectorAll('ta-button button, ta-button'));

  beforeEach(() => {
    localStorage.removeItem(TA_ANALYTICS_CONSENT_KEY);
    localStorage.removeItem(TA_ANALYTICS_INTERNAL_KEY);
    // Le téléchargement n'aboutit jamais : seuls le bandeau et le réglage sont sous test.
    loader = jasmine.createSpy('loader').and.returnValue(new Promise(() => {}));
  });

  afterEach(() => {
    localStorage.removeItem(TA_ANALYTICS_CONSENT_KEY);
    localStorage.removeItem(TA_ANALYTICS_INTERNAL_KEY);
  });

  describe('AnalyticsConsentBannerComponent', () => {
    it('ne rend rien sans clé de projet', () => {
      const fixture = create(AnalyticsConsentBannerComponent, '');
      expect(fixture.nativeElement.querySelector('.consent-layout')).toBeNull();
    });

    it('s’affiche tant que la personne n’a pas répondu', () => {
      const fixture = create(AnalyticsConsentBannerComponent);
      expect(fixture.nativeElement.querySelector('.consent-layout')).not.toBeNull();
      expect(buttons(fixture).length).toBeGreaterThanOrEqual(2);
    });

    it('disparaît après un refus, sans rien télécharger', () => {
      const fixture = create(AnalyticsConsentBannerComponent);
      fixture.componentInstance.choose('denied');
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('.consent-layout')).toBeNull();
      expect(TestBed.inject(TaAnalyticsService).consent()).toBe('denied');
      expect(loader).not.toHaveBeenCalled();
    });

    it('disparaît après un accord et lance le chargement', () => {
      const fixture = create(AnalyticsConsentBannerComponent);
      fixture.componentInstance.choose('granted');
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('.consent-layout')).toBeNull();
      expect(loader).toHaveBeenCalledTimes(1);
    });

    it('reste masqué sur un appareil exclu de la mesure', () => {
      localStorage.setItem(TA_ANALYTICS_INTERNAL_KEY, '1');
      const fixture = create(AnalyticsConsentBannerComponent);
      expect(fixture.nativeElement.querySelector('.consent-layout')).toBeNull();
    });

    it('n’offre le lien « En savoir plus » qu’avec une politique de confidentialité', () => {
      const fixture = create(AnalyticsConsentBannerComponent);
      expect(fixture.nativeElement.querySelector('ta-link')).toBeNull();
      fixture.componentRef.setInput('privacyUrl', 'https://exemple.test/privacy');
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('ta-link')).not.toBeNull();

      const open = spyOn(TestBed.inject(DOCUMENT).defaultView as Window, 'open');
      fixture.componentInstance.openPrivacy();
      expect(open).toHaveBeenCalledWith('https://exemple.test/privacy', '_blank', 'noopener,noreferrer');
    });
  });

  describe('AnalyticsConsentSettingComponent', () => {
    it('ne rend rien sans clé de projet', () => {
      const fixture = create(AnalyticsConsentSettingComponent, '');
      expect(fixture.nativeElement.querySelector('ta-toggle-card')).toBeNull();
    });

    it('reflète le choix et permet d’en changer', () => {
      const fixture = create(AnalyticsConsentSettingComponent);
      const analytics = TestBed.inject(TaAnalyticsService);
      expect(fixture.componentInstance.granted()).toBeFalse();

      (fixture.nativeElement.querySelector('.toggle-card') as HTMLElement).click();
      fixture.detectChanges();
      expect(analytics.consent()).toBe('granted');
      expect(fixture.nativeElement.querySelector('.toggle-card--active')).not.toBeNull();

      (fixture.nativeElement.querySelector('.toggle-card') as HTMLElement).click();
      fixture.detectChanges();
      expect(analytics.consent()).toBe('denied');
      expect(fixture.nativeElement.querySelector('.toggle-card--active')).toBeNull();
    });
  });
});
