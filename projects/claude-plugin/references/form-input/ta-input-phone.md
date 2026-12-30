# `<ta-input-phone>` — `InputPhoneComponent`

**Quand l'utiliser** : Rendu d'un `InputPhone` avec sélecteur de pays intégré.

**Usage direct** :
```html
<ta-input-phone [input]="myPhoneInput" [standalone]="true"></ta-input-phone>
```

**Notes** : Étend `TaAbstractInputComponent<InputPhone>`. Intègre `intl-tel-input` (chargé lazy). Ajoute automatiquement `phoneValidator()` au `formControl`. La valeur émise est en format E.164. Le signal `isReady` indique si la lib est initialisée. La feuille de style d'`intl-tel-input` et ses drapeaux sont embarqués dans le composant à la compilation de la lib (data URI) : aucune requête vers un CDN à l'exécution, rien à ajouter dans `angular.json` ni dans les styles de l'application. L'initialisation est différée d'une micro-tâche et annulée si le composant est détruit entre-temps.
