import { isNonNullable } from '../utils/array';

/**
 * Ce que la mesure d'usage retient sur l'appareil, par origine : le choix du bandeau et
 * l'exclusion des appareils de l'équipe. Tout est best-effort : sans stockage local
 * (navigation privée stricte), le choix vaut pour la page.
 */
export const TA_ANALYTICS_CONSENT_KEY = 'ta-analytics-consent';
export const TA_ANALYTICS_INTERNAL_KEY = 'ta-analytics-internal';
/** `?ph_optout=1` exclut l'appareil de la mesure, `?ph_optout=0` annule. */
export const TA_ANALYTICS_OPTOUT_PARAM = 'ph_optout';

export type TaAnalyticsConsentChoice = 'granted' | 'denied';

interface StoredConsent {
  choice: TaAnalyticsConsentChoice;
  version: number;
  at: string;
}

/** Choix enregistré pour cette version de la collecte ; `null` sans réponse, ou si la version a changé. */
export function readStoredAnalyticsConsent(version: number): TaAnalyticsConsentChoice | null {
  try {
    const raw = localStorage.getItem(TA_ANALYTICS_CONSENT_KEY);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw) as Partial<StoredConsent>;
    if (parsed.version !== version) {
      return null;
    }
    return parsed.choice === 'granted' || parsed.choice === 'denied' ? parsed.choice : null;
  } catch {
    return null;
  }
}

export function storeAnalyticsConsent(choice: TaAnalyticsConsentChoice, version: number): void {
  const stored: StoredConsent = { choice, version, at: new Date().toISOString() };
  try {
    localStorage.setItem(TA_ANALYTICS_CONSENT_KEY, JSON.stringify(stored));
  } catch {
    // Stockage indisponible : le choix vaut pour la page.
  }
}

export function storeAnalyticsInternalDevice(value: boolean): void {
  try {
    if (value) {
      localStorage.setItem(TA_ANALYTICS_INTERNAL_KEY, '1');
    } else {
      localStorage.removeItem(TA_ANALYTICS_INTERNAL_KEY);
    }
  } catch {
    // Stockage indisponible : vaut pour la page.
  }
}

/** `?ph_optout=1|0` dans l'adresse : `true` / `false`, `null` sans paramètre. */
export function analyticsOptOutParam(search: string): boolean | null {
  const value = new URLSearchParams(search).get(TA_ANALYTICS_OPTOUT_PARAM);
  if (value === '1') {
    return true;
  }
  if (value === '0') {
    return false;
  }
  return null;
}

/** L'appareil est exclu de la mesure : paramètre de l'adresse courante, sinon ce qui a été retenu. */
export function readAnalyticsInternalDevice(search: string): boolean {
  const param = analyticsOptOutParam(search);
  if (isNonNullable(param)) {
    storeAnalyticsInternalDevice(param);
    return param;
  }
  try {
    return localStorage.getItem(TA_ANALYTICS_INTERNAL_KEY) === '1';
  } catch {
    return false;
  }
}

/** Empreinte SHA-256 (hexadécimal) de l'adresse normalisée. */
export async function analyticsEmailHash(email: string): Promise<string> {
  const bytes = new TextEncoder().encode(email.trim().toLowerCase());
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
}

export async function isInternalAnalyticsEmail(
  email: string | null | undefined,
  hashes: readonly string[]
): Promise<boolean> {
  if (!email || !hashes.length || !globalThis.crypto?.subtle) {
    return false;
  }
  try {
    return hashes.includes(await analyticsEmailHash(email));
  } catch {
    return false;
  }
}
