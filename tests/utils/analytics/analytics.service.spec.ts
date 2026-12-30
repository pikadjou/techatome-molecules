import { ErrorHandler } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { ITaAnalyticsConfig } from '@lib/utils/analytics/analytics-config';
import { TaAnalyticsErrorHandler } from '@lib/utils/analytics/analytics-error-handler';
import {
  TA_ANALYTICS_CONSENT_KEY,
  TA_ANALYTICS_INTERNAL_KEY,
  analyticsEmailHash,
  storeAnalyticsConsent,
} from '@lib/utils/analytics/analytics-storage';
import { TA_ANALYTICS_LOADER, TaAnalyticsService } from '@lib/utils/analytics/analytics.service';
import { provideAnalytics } from '@lib/utils/analytics/provide';

const CLIENT_METHODS = [
  'init',
  'register',
  'identify',
  'capture',
  'captureException',
  'reset',
  'opt_in_capturing',
  'opt_out_capturing',
  'startSessionRecording',
  'stopSessionRecording',
  'get_session_replay_url',
];

describe('TaAnalyticsService', () => {
  let client: jasmine.SpyObj<any>;
  let loader: jasmine.Spy;

  const setup = (config: Partial<ITaAnalyticsConfig> | null = {}): TaAnalyticsService => {
    TestBed.configureTestingModule({
      providers: [
        config ? provideAnalytics({ app: 'test', appVersion: '1.2.3', key: 'phc_test', ...config }) : [],
        { provide: TA_ANALYTICS_LOADER, useValue: loader },
      ],
    });
    return TestBed.inject(TaAnalyticsService);
  };
  /** Laisse le chargement (promesse) aboutir. */
  const loaded = () => new Promise(resolve => setTimeout(resolve));

  beforeEach(() => {
    localStorage.removeItem(TA_ANALYTICS_CONSENT_KEY);
    localStorage.removeItem(TA_ANALYTICS_INTERNAL_KEY);
    client = jasmine.createSpyObj('posthog', CLIENT_METHODS);
    client.get_session_replay_url.and.returnValue('https://eu.posthog.com/replay/abc');
    loader = jasmine.createSpy('loader').and.callFake(() => Promise.resolve(client));
  });

  afterEach(() => {
    localStorage.removeItem(TA_ANALYTICS_CONSENT_KEY);
    localStorage.removeItem(TA_ANALYTICS_INTERNAL_KEY);
  });

  it('reste inerte sans provideAnalytics', async () => {
    const analytics = setup(null);
    analytics.setConsent('granted');
    await loaded();
    expect(analytics.available()).toBeFalse();
    expect(analytics.consentPending()).toBeFalse();
    expect(loader).not.toHaveBeenCalled();
  });

  it('reste inerte sans clé de projet, sans bandeau', async () => {
    const analytics = setup({ key: '' });
    analytics.setConsent('granted');
    await loaded();
    expect(analytics.available()).toBeFalse();
    expect(analytics.consentPending()).toBeFalse();
    expect(loader).not.toHaveBeenCalled();
  });

  it('attend la réponse au bandeau : rien n’est téléchargé sans consentement', async () => {
    const analytics = setup();
    await loaded();
    expect(analytics.consentPending()).toBeTrue();
    expect(analytics.collecting()).toBeFalse();
    expect(loader).not.toHaveBeenCalled();
  });

  it('ne télécharge rien après un refus', async () => {
    const analytics = setup();
    analytics.setConsent('denied');
    await loaded();
    expect(analytics.consentPending()).toBeFalse();
    expect(loader).not.toHaveBeenCalled();
  });

  it('démarre sans bandeau quand l’accord est acquis par défaut', async () => {
    const analytics = setup({ consentGrantedByDefault: true });
    analytics.start();
    await loaded();
    expect(analytics.consentPending()).toBeFalse();
    expect(analytics.collecting()).toBeTrue();
    expect(client.init).toHaveBeenCalledTimes(1);
  });

  it('respecte un refus enregistré même quand l’accord est acquis par défaut', async () => {
    storeAnalyticsConsent('denied', 1);
    const analytics = setup({ consentGrantedByDefault: true });
    analytics.start();
    await loaded();
    expect(analytics.collecting()).toBeFalse();
    expect(loader).not.toHaveBeenCalled();
  });

  it('joint l’environnement à chaque événement quand il est configuré', async () => {
    const analytics = setup({ environment: 'prod' });
    analytics.setConsent('granted');
    await loaded();
    expect(client.register).toHaveBeenCalledWith({ app: 'test', app_version: '1.2.3', environment: 'prod' });
  });

  it('charge PostHog dès l’accord, avec la clé et l’application', async () => {
    const analytics = setup();
    analytics.setConsent('granted');
    await loaded();
    expect(loader).toHaveBeenCalledTimes(1);
    expect(client.init).toHaveBeenCalledWith('phc_test', jasmine.objectContaining({ persistence: 'localStorage' }));
    expect(client.register).toHaveBeenCalledWith({ app: 'test', app_version: '1.2.3' });
    expect(client.startSessionRecording).toHaveBeenCalled();
    expect(analytics.collecting()).toBeTrue();
  });

  it('charge PostHog au démarrage quand l’accord est déjà enregistré', async () => {
    storeAnalyticsConsent('granted', 1);
    setup();
    await loaded();
    expect(loader).toHaveBeenCalledTimes(1);
  });

  it('redemande l’accord quand la version de la collecte change', async () => {
    storeAnalyticsConsent('granted', 1);
    const analytics = setup({ consentVersion: 2 });
    await loaded();
    expect(analytics.consentPending()).toBeTrue();
    expect(loader).not.toHaveBeenCalled();
  });

  it('applique l’identité et le contexte mémorisés avant le chargement', async () => {
    const analytics = setup();
    analytics.identify('user:42', { email: 'a@b.test' });
    analytics.setContext({ role: 'owner' });
    expect(loader).not.toHaveBeenCalled();
    analytics.setConsent('granted');
    await loaded();
    expect(client.identify).toHaveBeenCalledWith('user:42', { email: 'a@b.test' });
    expect(client.register).toHaveBeenCalledWith({ role: 'owner' });
  });

  it('coupe tout et oublie l’identité au retrait du consentement', async () => {
    const analytics = setup();
    analytics.setConsent('granted');
    await loaded();
    analytics.setConsent('denied');
    expect(client.stopSessionRecording).toHaveBeenCalled();
    expect(client.opt_out_capturing).toHaveBeenCalled();
    expect(client.reset).toHaveBeenCalled();
    analytics.capture('après refus');
    expect(client.capture).not.toHaveBeenCalled();
    expect(analytics.replayUrl()).toBeUndefined();
  });

  it('reprend sans retélécharger quand l’accord revient', async () => {
    const analytics = setup();
    analytics.setConsent('granted');
    await loaded();
    analytics.setConsent('denied');
    analytics.setConsent('granted');
    await loaded();
    expect(loader).toHaveBeenCalledTimes(1);
    expect(client.opt_in_capturing).toHaveBeenCalled();
  });

  it('n’enregistre rien tant que la mesure est suspendue', async () => {
    const analytics = setup();
    analytics.setConsent('granted');
    await loaded();
    client.startSessionRecording.calls.reset();
    analytics.suspend(true);
    expect(client.stopSessionRecording).toHaveBeenCalled();
    analytics.capture('pendant');
    analytics.captureException(new Error('pendant'));
    expect(client.capture).not.toHaveBeenCalled();
    expect(client.captureException).not.toHaveBeenCalled();
    analytics.suspend(false);
    expect(client.startSessionRecording).toHaveBeenCalled();
    analytics.capture('après');
    expect(client.capture).toHaveBeenCalledWith('après', undefined);
  });

  it('exclut l’appareil d’un compte de l’équipe et arrête la mesure', async () => {
    const hash = await analyticsEmailHash('equipe@exemple.test');
    const analytics = setup({ internalAccountHashes: [hash] });
    analytics.setConsent('granted');
    await loaded();
    expect(await analytics.excludeInternalAccount('client@exemple.test')).toBeFalse();
    expect(analytics.available()).toBeTrue();
    expect(await analytics.excludeInternalAccount('Equipe@exemple.test')).toBeTrue();
    expect(analytics.available()).toBeFalse();
    expect(analytics.consentPending()).toBeFalse();
    expect(client.opt_out_capturing).toHaveBeenCalled();
    expect(localStorage.getItem(TA_ANALYTICS_INTERNAL_KEY)).toBe('1');
  });

  it('ne charge rien sur un appareil déjà exclu, même avec l’accord', async () => {
    localStorage.setItem(TA_ANALYTICS_INTERNAL_KEY, '1');
    storeAnalyticsConsent('granted', 1);
    const analytics = setup();
    await loaded();
    expect(analytics.available()).toBeFalse();
    expect(loader).not.toHaveBeenCalled();
  });

  it('oublie l’identité à la déconnexion et garde l’application', async () => {
    const analytics = setup();
    analytics.setConsent('granted');
    analytics.identify('user:42');
    await loaded();
    client.register.calls.reset();
    analytics.reset();
    expect(client.reset).toHaveBeenCalled();
    expect(client.register).toHaveBeenCalledWith({ app: 'test', app_version: '1.2.3' });
    analytics.identify('user:42');
    expect(client.identify).toHaveBeenCalledTimes(2);
  });

  it('continue sans mesure quand le téléchargement échoue (bloqueur), et réessaie ensuite', async () => {
    loader.and.callFake(() => Promise.reject(new Error('bloqué')));
    const analytics = setup();
    analytics.setConsent('granted');
    await loaded();
    expect(() => analytics.capture('x')).not.toThrow();
    loader.and.callFake(() => Promise.resolve(client));
    analytics.setConsent('granted');
    await loaded();
    expect(loader).toHaveBeenCalledTimes(2);
    expect(client.init).toHaveBeenCalled();
  });

  it('donne le lien de l’enregistrement en cours', async () => {
    const analytics = setup();
    expect(analytics.replayUrl()).toBeUndefined();
    analytics.setConsent('granted');
    await loaded();
    expect(analytics.replayUrl()).toBe('https://eu.posthog.com/replay/abc');
  });

  describe('TaAnalyticsErrorHandler', () => {
    let handler: ErrorHandler;

    beforeEach(async () => {
      const analytics = setup();
      analytics.setConsent('granted');
      await loaded();
      handler = TestBed.inject(ErrorHandler);
      spyOn(console, 'error');
    });

    it('est le gestionnaire d’erreurs posé par provideAnalytics et garde la console', () => {
      expect(handler instanceof TaAnalyticsErrorHandler).toBeTrue();
      handler.handleError(new Error('boum'));
      expect(console.error).toHaveBeenCalled();
      expect(client.captureException).toHaveBeenCalledTimes(1);
    });

    it('ne remonte une même erreur qu’une fois dans la fenêtre', () => {
      handler.handleError(new Error('boum'));
      handler.handleError(new Error('boum'));
      handler.handleError(new Error('autre'));
      expect(client.captureException).toHaveBeenCalledTimes(2);
    });

    it('déballe un rejet de promesse', () => {
      const cause = new Error('rejet');
      handler.handleError({ rejection: cause });
      expect(client.captureException).toHaveBeenCalledWith(cause, undefined);
    });

    it('plafonne les erreurs distinctes par minute', () => {
      for (let index = 0; index < 30; index++) {
        handler.handleError(new Error(`erreur ${index}`));
      }
      expect(client.captureException).toHaveBeenCalledTimes(20);
    });
  });
});
