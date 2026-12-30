# `InputAddress` (extends `InputBase<Partial<IAddressValue>>`)

**Quand l'utiliser** : Saisie d'une adresse complète (rue, numéro, étage, ville, code postal, pays).

**Type de valeur** :
```typescript
interface IAddressValue {
  street: string | null; number: string | null; floor: string | null;
  city: string | null; zipCode: string | null; country: string | null;
  longitude: number | null; latitude: number | null;
}
```

**Sous-inputs publics** (chaque champ est un `InputTextBox`) :
`street`, `number`, `floor`, `city`, `country`, `zipCode`

**Interface de config** :
```typescript
new InputAddress({ key: 'address', label: 'form.address', value: data?.address })

// Adresse facultative : vide = valide, commencée = rue et commune requises
new InputAddress({ key: 'address', label: 'form.address', optional: true, value: data?.address })
```

**Options propres** :
- `optional?: boolean` (défaut `false`) — par défaut la rue et la commune sont toujours exigées. Avec `optional: true`, une adresse entièrement vide est valide et ses sous-champs n'affichent pas de marque d'obligation ; dès qu'une partie est saisie (rue, numéro, complément, commune), la rue et la commune redeviennent requises. Le pays, semé par défaut, ne compte pas. Les validateurs posés sur le champ lui-même (`validators`) restent alors actifs : c'est là qu'on exige une adresse « complète ou vide » (`InputAddress.isEmpty(v) || InputAddress.isComplete(v)`).
- `priorityCountries?: string[]` — codes ISO alpha-2 en tête de la liste des pays.

**Méthodes** :
- `updateValue()` — recompose la valeur depuis les sous-inputs
- `static formatAddressForm(data)` — extrait les champs depuis un objet plat
- `static isEmpty(address)` — aucune partie saisie (le pays et les repères géographiques ne comptent pas)
- `static isComplete(address)` — rue, numéro, code postal, commune et pays renseignés

**Notes** : `controlType = 'address'`. Le setter `value` distribue les données dans les sous-inputs automatiquement.
