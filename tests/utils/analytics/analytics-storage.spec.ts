import {
  TA_ANALYTICS_CONSENT_KEY,
  TA_ANALYTICS_INTERNAL_KEY,
  analyticsEmailHash,
  analyticsOptOutParam,
  isInternalAnalyticsEmail,
  readAnalyticsInternalDevice,
  readStoredAnalyticsConsent,
  storeAnalyticsConsent,
} from '@lib/utils/analytics/analytics-storage';

describe('analytics-storage', () => {
  afterEach(() => {
    localStorage.removeItem(TA_ANALYTICS_CONSENT_KEY);
    localStorage.removeItem(TA_ANALYTICS_INTERNAL_KEY);
  });

  it('ne retient aucun choix tant que la personne n’a pas répondu', () => {
    expect(readStoredAnalyticsConsent(1)).toBeNull();
  });

  it('retient le choix pour la version de la collecte', () => {
    storeAnalyticsConsent('granted', 1);
    expect(readStoredAnalyticsConsent(1)).toBe('granted');
    storeAnalyticsConsent('denied', 1);
    expect(readStoredAnalyticsConsent(1)).toBe('denied');
  });

  it('redemande l’accord quand la version de la collecte change', () => {
    storeAnalyticsConsent('granted', 1);
    expect(readStoredAnalyticsConsent(2)).toBeNull();
  });

  it('ignore un stockage illisible ou un choix inconnu', () => {
    localStorage.setItem(TA_ANALYTICS_CONSENT_KEY, '{pas du json');
    expect(readStoredAnalyticsConsent(1)).toBeNull();
    localStorage.setItem(TA_ANALYTICS_CONSENT_KEY, JSON.stringify({ choice: 'peut-être', version: 1 }));
    expect(readStoredAnalyticsConsent(1)).toBeNull();
  });

  it('lit le paramètre ph_optout', () => {
    expect(analyticsOptOutParam('?ph_optout=1')).toBeTrue();
    expect(analyticsOptOutParam('?a=b&ph_optout=0')).toBeFalse();
    expect(analyticsOptOutParam('?ph_optout=oui')).toBeNull();
    expect(analyticsOptOutParam('')).toBeNull();
  });

  it('retient l’exclusion demandée par l’adresse, et son annulation', () => {
    expect(readAnalyticsInternalDevice('')).toBeFalse();
    expect(readAnalyticsInternalDevice('?ph_optout=1')).toBeTrue();
    expect(localStorage.getItem(TA_ANALYTICS_INTERNAL_KEY)).toBe('1');
    expect(readAnalyticsInternalDevice('')).toBeTrue();
    expect(readAnalyticsInternalDevice('?ph_optout=0')).toBeFalse();
    expect(localStorage.getItem(TA_ANALYTICS_INTERNAL_KEY)).toBeNull();
  });

  it('empreinte SHA-256 de l’adresse normalisée (identique à node:crypto)', async () => {
    expect(await analyticsEmailHash('  ABC ')).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  });

  it('reconnaît un compte interne par son empreinte, jamais par l’adresse en clair', async () => {
    const hash = await analyticsEmailHash('equipe@exemple.test');
    expect(await isInternalAnalyticsEmail('Equipe@Exemple.test ', [hash])).toBeTrue();
    expect(await isInternalAnalyticsEmail('autre@exemple.test', [hash])).toBeFalse();
    expect(await isInternalAnalyticsEmail(null, [hash])).toBeFalse();
    expect(await isInternalAnalyticsEmail('equipe@exemple.test', [])).toBeFalse();
  });
});
