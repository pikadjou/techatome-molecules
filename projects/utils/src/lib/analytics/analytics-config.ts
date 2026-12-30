import { InjectionToken } from '@angular/core';

import type { CaptureResult, PostHogConfig } from 'posthog-js';

import { TA_ANALYTICS_MASKED_ZONE_SELECTOR, redactText } from './analytics-redaction';

/** Hôte d'ingestion par défaut : région UE (Francfort). */
export const TA_ANALYTICS_DEFAULT_HOST = 'https://eu.i.posthog.com';

/**
 * Libellés d'interface toujours lisibles, même dans une zone masquée (`[data-ph-mask]`) :
 * la navigation, les intitulés de champs, les en-têtes de tableaux. `data-ph-unmask` permet
 * d'en ajouter un ; jamais sur une donnée.
 */
export const TA_ANALYTICS_UNMASKED_TEXT_SELECTOR = 'nav, label, th, legend, [data-ph-unmask]';

/**
 * Éléments remplacés par un bloc vide : photos, aperçus de pièces, cadres intégrés. Le
 * masquage du texte ne couvre pas les images.
 */
export const TA_ANALYTICS_BLOCKED_SELECTOR = 'img, picture, video, object, embed, iframe, canvas';

export interface ITaAnalyticsConfig {
  /**
   * Clé du projet PostHog (publique par nature : elle part dans le bundle). Vide = mesure
   * désactivée : rien n'est chargé, aucun bandeau de consentement.
   */
  key: string;
  /** Hôte d'ingestion ; défaut : région UE. */
  host?: string;
  /** Nom de l'application, joint à chaque événement (un projet PostHog peut en recevoir plusieurs). */
  app: string;
  appVersion?: string;
  /**
   * Environnement (`prod`, `dev`…), joint à chaque événement quand un même projet PostHog reçoit
   * plusieurs environnements.
   */
  environment?: string;
  /**
   * Adresses des API de l'application : leurs requêtes portent l'identifiant de session, une
   * erreur serveur se retrouve à côté de l'enregistrement qui l'a provoquée. Ces en-têtes
   * (`X-POSTHOG-SESSION-ID`…) doivent être autorisés par le CORS de l'API, sinon ses requêtes
   * échouent au preflight dès le consentement donné : ne renseigner qu'après l'avoir vérifié.
   */
  apiUrls?: string[];
  /** À monter quand ce qui est collecté change : le bandeau redemande l'accord. Défaut : 1. */
  consentVersion?: number;
  /**
   * Accord acquis sans le demander : pas de bandeau, la mesure démarre aussitôt. Un refus posé
   * dans les réglages reste respecté. Réservé aux environnements de test, sans vraies personnes :
   * en production, l'accord doit être demandé. Défaut : `false`.
   */
  consentGrantedByDefault?: boolean;
  /**
   * SHA-256 de l'adresse e-mail (minuscules, sans espaces) des comptes de l'équipe, exclus de
   * la mesure : l'adresse elle-même ne figure jamais dans le code livré aux navigateurs.
   * `node -e "console.log(require('crypto').createHash('sha256').update('adresse').digest('hex'))"`
   */
  internalAccountHashes?: readonly string[];
  /** Éléments remplacés par un bloc vide dans les enregistrements ; défaut : images, vidéos, cadres. */
  blockSelector?: string;
}

export const TA_ANALYTICS_CONFIG = new InjectionToken<ITaAnalyticsConfig>('ta_analytics_config');

/** Un segment d'adresse aussi long est un jeton (invitation, réinitialisation…). */
const TOKEN_SEGMENT = /^[A-Za-z0-9_-]{32,}$/;

/**
 * Adresse sans paramètres ni ancre, jetons remplacés : les liens d'invitation, de
 * réinitialisation ou de connexion ne doivent jamais partir chez PostHog.
 */
export function sanitizeAnalyticsUrl(value: string): string {
  const [withoutQuery] = value.split(/[?#]/);
  const match = /^([a-z][a-z0-9+.-]*:\/\/[^/]+)?(.*)$/i.exec(withoutQuery);
  const origin = match?.[1] ?? '';
  const path = (match?.[2] ?? '')
    .split('/')
    .map(segment => (TOKEN_SEGMENT.test(segment) ? ':token' : segment))
    .join('/');
  return origin + path;
}

const URL_KEY = /(url|referrer|pathname|href)$/i;

function sanitizeProperties(props: Record<string, unknown> | undefined): void {
  if (!props) {
    return;
  }
  for (const key of Object.keys(props)) {
    const value = props[key];
    if (typeof value === 'string' && URL_KEY.test(key)) {
      props[key] = sanitizeAnalyticsUrl(value);
    }
  }
}

/** Nettoie les adresses de chaque événement (propriétés et propriétés de personne). */
export function sanitizeAnalyticsEvent(event: CaptureResult | null): CaptureResult | null {
  if (!event) {
    return event;
  }
  sanitizeProperties(event.properties);
  sanitizeProperties(event.$set as Record<string, unknown> | undefined);
  sanitizeProperties(event.$set_once as Record<string, unknown> | undefined);
  return event;
}

/**
 * Texte d'un enregistrement : lisible, sauf les données sensibles (`redactText`) et tout le
 * texte des zones masquées.
 */
export function maskAnalyticsText(text: string, element?: HTMLElement | null): string {
  if (element?.closest?.(TA_ANALYTICS_UNMASKED_TEXT_SELECTOR)) {
    return text;
  }
  if (element?.closest?.(TA_ANALYTICS_MASKED_ZONE_SELECTOR)) {
    return text.replace(/\S/g, '*');
  }
  return redactText(text);
}

function hostnameOf(url: string): string | null {
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}

/** Configuration PostHog commune aux applications. `isSuspended` : aucun événement ne part. */
export function analyticsInitConfig(config: ITaAnalyticsConfig, isSuspended: () => boolean): Partial<PostHogConfig> {
  const hostnames = (config.apiUrls ?? []).map(hostnameOf).filter((hostname): hostname is string => !!hostname);
  return {
    api_host: config.host || TA_ANALYTICS_DEFAULT_HOST,
    defaults: '2026-08-30',
    // Pages vues d'une application monopage : à chaque changement d'adresse.
    capture_pageview: 'history_change',
    // Profils seulement pour les personnes identifiées (connectées).
    person_profiles: 'identified_only',
    persistence: 'localStorage',
    // Les erreurs passent par `TaAnalyticsErrorHandler` (dédoublonnées) : pas de doublon.
    capture_exceptions: false,
    // Les clics capturés automatiquement ne portent ni texte ni attributs.
    mask_all_text: true,
    mask_all_element_attributes: true,
    enable_recording_console_log: false,
    session_recording: {
      // Saisies masquées en entier ; le texte affiché passe par `maskAnalyticsText`.
      maskAllInputs: true,
      maskTextSelector: '*',
      maskTextFn: maskAnalyticsText,
      blockSelector: config.blockSelector || TA_ANALYTICS_BLOCKED_SELECTOR,
      // Ni en-têtes (jeton de session) ni corps (données personnelles) des requêtes.
      recordHeaders: false,
      recordBody: false,
    },
    tracing_headers: [...new Set(hostnames)],
    before_send: event => (isSuspended() ? null : sanitizeAnalyticsEvent(event)),
  };
}
