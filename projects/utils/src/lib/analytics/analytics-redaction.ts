/**
 * Masquage ciblé des enregistrements de session : l'écran reste lisible, seules les données
 * sensibles sont remplacées par des astérisques.
 *
 *  - adresses e-mail, numéros de téléphone, IBAN, communications structurées, montants :
 *    reconnus par leur forme (`redactText`) ;
 *  - noms de famille : appris dans les réponses de l'API (`taAnalyticsRedactionInterceptor`),
 *    puis masqués partout où ils s'affichent ;
 *  - écrans sensibles (finances, revenus, pièces justificatives) : tout le texte d'un élément
 *    `[data-ph-mask]` est masqué, sauf les libellés d'interface.
 *
 * Les saisies et les images restent masquées en entier (`analytics-config.ts`).
 */

/** Zone dont tout le texte est masqué. */
export const TA_ANALYTICS_MASKED_ZONE_SELECTOR = '[data-ph-mask]';

const asterisks = (value: string) => value.replace(/\S/g, '*');

const EMAIL = /[^\s@<>()[\]"',;:]+@[^\s@<>()[\]"',;:]+\.[a-z]{2,}/gi;
const IBAN = /\b[A-Z]{2}\d{2}(?:[ \u00a0]?[A-Z0-9]{4}){2,7}(?:[ \u00a0]?[A-Z0-9]{1,4})?\b/g;
const STRUCTURED_COMMUNICATION = /\+{3}\s?\d{3}\/\d{4}\/\d{5}\s?\+{3}/g;
const SPACE = "[\\s\\u00a0\\u202f.']";
/** Montant avec devise (« 12,50 € », « EUR 1 200 », « -35 € »). */
const AMOUNT_WITH_CURRENCY = new RegExp(
  `(?:[-−+]\\s?)?(?:€|EUR)\\s?[-−]?\\d(?:\\d|${SPACE}\\d|[,.]\\d)*|(?:[-−+]\\s?)?\\d(?:\\d|${SPACE}\\d|[,.]\\d)*\\s?(?:€|EUR)`,
  'gi'
);
/** Montant décimal sans devise (« 1 234,56 », « 45.00 »). */
const DECIMAL_AMOUNT = new RegExp(`(?<![\\d/])[-−]?\\d{1,3}(?:${SPACE}?\\d{3})*[,.]\\d{2}(?![\\d/])`, 'g');
/** Suite de chiffres commençant par « + » ou « 0 » : un téléphone si elle en compte 9 à 15. */
const PHONE_CANDIDATE = /(?:\+|\b0)[\d\s\u00a0()./-]{7,}\d/g;
const DATE_LIKE = /^\d{1,2}[./-]\d{1,2}[./-]\d{2,4}$/;
const NAME_TOKEN = /[\p{L}][\p{L}'’]*/gu;

function maskPhones(text: string): string {
  return text.replace(PHONE_CANDIDATE, match => {
    const digits = match.replace(/\D/g, '').length;
    if (digits < 9 || digits > 15 || DATE_LIKE.test(match.trim())) {
      return match;
    }
    return asterisks(match);
  });
}

/** Particules trop courantes pour être masquées seules (« de », « van »…). */
const PARTICLES = new Set([
  'de',
  'du',
  'des',
  'la',
  'le',
  'les',
  'van',
  'von',
  'der',
  'den',
  'het',
  'ten',
  'ter',
  'el',
  'al',
  'di',
  'da',
  'dos',
  'del',
  'y',
  'et',
  'mc',
  'st',
]);
const MAX_NAMES = 50_000;
const names = new Set<string>();

/** Retient les mots d'un nom de famille (`skipFirst` : nom complet « Prénom Nom »). */
export function registerSensitiveName(value: string, skipFirst = false): void {
  const tokens = value.match(NAME_TOKEN) ?? [];
  for (const token of skipFirst ? tokens.slice(1) : tokens) {
    if (names.size >= MAX_NAMES) {
      return;
    }
    const key = token.toLocaleLowerCase();
    if (key.length >= 2 && !PARTICLES.has(key)) {
      names.add(key);
    }
  }
}

export function clearSensitiveNames(): void {
  names.clear();
}

const LAST_NAME_KEY = /^(last_?name|surname|family_?name|nom)$/i;
/** Nom complet « Prénom Nom » d'une personne : `fullName`, `tenantName`, `ownerName`… */
const FULL_NAME_KEY =
  /(full_?name|display_?name|(?:tenant|owner|landlord|author|member|person|contact|user|sender|recipient|reviewer|visitor|applicant|guardian|beneficiary)_?name)$/i;
const MAX_DEPTH = 12;
const MAX_NODES = 100_000;

/** Parcourt une réponse JSON et retient les noms de famille qu'elle contient. */
export function collectSensitiveNames(body: unknown): void {
  let visited = 0;
  const walk = (value: unknown, depth: number): void => {
    if (depth > MAX_DEPTH || ++visited > MAX_NODES || !value || typeof value !== 'object') {
      return;
    }
    if (Array.isArray(value)) {
      for (const item of value) {
        walk(item, depth + 1);
      }
      return;
    }
    for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
      if (typeof child === 'string') {
        if (LAST_NAME_KEY.test(key)) {
          registerSensitiveName(child);
        } else if (FULL_NAME_KEY.test(key)) {
          registerSensitiveName(child, true);
        }
      } else if (child && typeof child === 'object') {
        walk(child, depth + 1);
      }
    }
  };
  walk(body, 0);
}

/** Masque un mot connu comme nom de famille s'il est écrit comme un nom (majuscule initiale). */
function maskNames(text: string): string {
  if (!names.size) {
    return text;
  }
  return text.replace(NAME_TOKEN, token => {
    const first = token[0];
    if (first === first.toLocaleLowerCase()) {
      return token;
    }
    return names.has(token.toLocaleLowerCase()) ? asterisks(token) : token;
  });
}

/** Texte affiché, données sensibles remplacées par des astérisques (longueur conservée). */
export function redactText(text: string): string {
  if (!text.trim()) {
    return text;
  }
  let out = text.replace(EMAIL, asterisks);
  out = out.replace(STRUCTURED_COMMUNICATION, asterisks);
  out = out.replace(IBAN, asterisks);
  out = out.replace(AMOUNT_WITH_CURRENCY, asterisks);
  out = out.replace(DECIMAL_AMOUNT, asterisks);
  out = maskPhones(out);
  return maskNames(out);
}
