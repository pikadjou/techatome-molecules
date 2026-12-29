import {
  clearSensitiveNames,
  collectSensitiveNames,
  redactText,
  registerSensitiveName,
} from '@lib/utils/analytics/analytics-redaction';

describe('analytics-redaction', () => {
  afterEach(() => clearSensitiveNames());

  it('masque e-mails, téléphones, IBAN et communications structurées', () => {
    expect(redactText('Contact : jean.dupont@exemple.be')).toBe('Contact : **********************');
    expect(redactText('Tél. 0470 12 34 56')).toBe('Tél. **** ** ** **');
    expect(redactText('+32 470 12 34 56')).toBe('*** *** ** ** **');
    expect(redactText('BE68 5390 0754 7034')).toBe('**** **** **** ****');
    expect(redactText('+++090/9337/55493+++')).toBe('********************');
  });

  it('masque les montants, avec ou sans devise', () => {
    expect(redactText('Loyer : 850,00 €')).toBe('Loyer : ****** *');
    expect(redactText('€ 35')).toBe('* **');
    expect(redactText('Solde 1 234,56')).toBe('Solde * ******');
  });

  it('laisse les dates, heures et nombres ordinaires', () => {
    expect(redactText('Le 01/02/2026 à 18:30')).toBe('Le 01/02/2026 à 18:30');
    expect(redactText('Étage 3 — 12 visites')).toBe('Étage 3 — 12 visites');
  });

  it('masque les noms de famille appris, pas les prénoms ni les mots courants', () => {
    collectSensitiveNames({
      data: { users: [{ firstname: 'Jean', lastname: 'Van Damme' }, { lastName: 'Rose' }] },
      review: { authorName: 'Marie Lefèvre' },
    });
    expect(redactText('Jean Van Damme')).toBe('Jean Van *****');
    expect(redactText('Marie Lefèvre a écrit')).toBe('Marie ******* a écrit');
    expect(redactText('Une rose rouge, Rose !')).toBe('Une rose rouge, **** !');
  });

  it('ne retient pas les noms qui ne sont pas ceux d’une personne', () => {
    collectSensitiveNames({ company: { companyName: 'Immo Liège' }, file: { fileName: 'Bail Signé' } });
    expect(redactText('Immo Liège — Bail Signé')).toBe('Immo Liège — Bail Signé');
  });

  it('ne retient pas les particules seules', () => {
    registerSensitiveName('de la Fontaine');
    expect(redactText('Visite de contrôle')).toBe('Visite de contrôle');
    expect(redactText('Jean de la Fontaine')).toBe('Jean de la ********');
  });

  it('oublie les noms appris à la demande', () => {
    registerSensitiveName('Dupont');
    clearSensitiveNames();
    expect(redactText('Jean Dupont')).toBe('Jean Dupont');
  });
});
