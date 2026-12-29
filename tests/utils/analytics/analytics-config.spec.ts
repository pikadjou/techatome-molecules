import {
  TA_ANALYTICS_BLOCKED_SELECTOR,
  TA_ANALYTICS_DEFAULT_HOST,
  analyticsInitConfig,
  maskAnalyticsText,
  sanitizeAnalyticsEvent,
  sanitizeAnalyticsUrl,
} from '@lib/utils/analytics/analytics-config';
import { clearSensitiveNames } from '@lib/utils/analytics/analytics-redaction';

describe('analytics-config', () => {
  afterEach(() => clearSensitiveNames());

  describe('sanitizeAnalyticsUrl', () => {
    it('retire paramètres et ancre', () => {
      expect(sanitizeAnalyticsUrl('https://app.exemple.test/reset-password?code=abc#x')).toBe(
        'https://app.exemple.test/reset-password'
      );
    });

    it('remplace un segment-jeton, garde les identifiants courts', () => {
      const token = 'a'.repeat(40);
      expect(sanitizeAnalyticsUrl(`https://x.test/invite/${token}/accept`)).toBe('https://x.test/invite/:token/accept');
      expect(sanitizeAnalyticsUrl('/members/abcdefghijklmnopqrstuvwx')).toBe('/members/abcdefghijklmnopqrstuvwx');
    });

    it('traite un chemin relatif', () => {
      expect(sanitizeAnalyticsUrl('/c/home?club=1')).toBe('/c/home');
    });
  });

  describe('sanitizeAnalyticsEvent', () => {
    it('nettoie toutes les propriétés d’adresse, y compris celles de la personne', () => {
      const event: any = {
        event: '$pageview',
        properties: {
          $current_url: 'https://x.test/a?token=1',
          $referrer: 'https://mail.test/?u=parent@x.be',
          $pathname: '/a?b=1',
          other: 'garde?ceci',
        },
        $set: { $initial_current_url: 'https://x.test/b?c=1' },
      };
      sanitizeAnalyticsEvent(event);
      expect(event.properties.$current_url).toBe('https://x.test/a');
      expect(event.properties.$referrer).toBe('https://mail.test/');
      expect(event.properties.$pathname).toBe('/a');
      expect(event.properties.other).toBe('garde?ceci');
      expect(event.$set.$initial_current_url).toBe('https://x.test/b');
    });

    it('laisse passer null', () => {
      expect(sanitizeAnalyticsEvent(null)).toBeNull();
    });
  });

  describe('maskAnalyticsText', () => {
    it('laisse lisible le texte ordinaire, masque les données sensibles', () => {
      const p = document.createElement('p');
      expect(maskAnalyticsText('Visite du mardi', p)).toBe('Visite du mardi');
      expect(maskAnalyticsText('Écrire à a.b@c.be', p)).toBe('Écrire à ********');
    });

    it('masque tout le texte d’une zone masquée, sauf les libellés', () => {
      const zone = document.createElement('section');
      zone.setAttribute('data-ph-mask', '');
      const cell = document.createElement('td');
      const head = document.createElement('th');
      zone.append(cell, head);
      expect(maskAnalyticsText('Loyer Dupont', cell)).toBe('***** ******');
      expect(maskAnalyticsText('Montant', head)).toBe('Montant');
    });

    it('laisse lisibles la navigation, les intitulés et les en-têtes', () => {
      const nav = document.createElement('nav');
      const link = document.createElement('a');
      nav.appendChild(link);
      expect(maskAnalyticsText('Biens', link)).toBe('Biens');
      expect(maskAnalyticsText('Nom', document.createElement('label'))).toBe('Nom');
      expect(maskAnalyticsText('Date', document.createElement('th'))).toBe('Date');
    });
  });

  describe('analyticsInitConfig', () => {
    const base = { app: 'test', key: 'phc_test' };

    it('vise la région UE par défaut et fait passer tout le texte par le masquage', () => {
      const config = analyticsInitConfig(base, () => false);
      expect(config.api_host).toBe(TA_ANALYTICS_DEFAULT_HOST);
      expect(config.session_recording?.maskAllInputs).toBeTrue();
      expect(config.session_recording?.maskTextSelector).toBe('*');
      expect(config.session_recording?.maskTextFn).toBe(maskAnalyticsText);
      expect(config.session_recording?.blockSelector).toBe(TA_ANALYTICS_BLOCKED_SELECTOR);
      expect(config.session_recording?.recordHeaders).toBeFalse();
      expect(config.session_recording?.recordBody).toBeFalse();
      expect(config.mask_all_text).toBeTrue();
      expect(config.capture_exceptions).toBeFalse();
      expect(config.tracing_headers).toEqual([]);
    });

    it('reprend l’hôte et le sélecteur de blocage de l’application', () => {
      const config = analyticsInitConfig(
        { ...base, blockSelector: 'video', host: 'https://ph.exemple.test' },
        () => false
      );
      expect(config.api_host).toBe('https://ph.exemple.test');
      expect(config.session_recording?.blockSelector).toBe('video');
    });

    it('envoie les en-têtes de session vers les API déclarées seulement', () => {
      const config = analyticsInitConfig(
        { ...base, apiUrls: ['https://api.exemple.test/graphql', 'https://api.exemple.test/api', 'pas une adresse'] },
        () => false
      );
      expect(config.tracing_headers).toEqual(['api.exemple.test']);
    });

    it('n’envoie rien tant que la mesure est suspendue', () => {
      let suspended = true;
      const config = analyticsInitConfig(base, () => suspended);
      const event: any = { event: '$pageview', properties: {} };
      expect((config.before_send as (e: any) => any)(event)).toBeNull();
      suspended = false;
      expect((config.before_send as (e: any) => any)(event)).toBe(event);
    });
  });
});
