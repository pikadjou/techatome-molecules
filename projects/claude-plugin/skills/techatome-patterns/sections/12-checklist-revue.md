## 12. CHECKLIST DE REVUE DE CODE

- [ ] Clés d'objets triées alphabétiquement (`sort-keys` ESLint) — dans les applications ; la règle est désactivée dans le dépôt des librairies `techatome-molecules`
- [ ] Imports dans l'ordre : Angular → RxJS → tiers → @ta → src → relative
- [ ] Pas d'imports inutilisés
- [ ] `loadComponent` avec lazy import sur toutes les routes
- [ ] Guards (`AuthGuard`, `FeatureGuard`) sur toutes les routes protégées
- [ ] `TaRoutes.addRoute()` + enum pour chaque feature de routing
- [ ] Service de formulaire dédié (pas de `new InputXxx()` dans le composant)
- [ ] Enum pour les clés de champs de formulaire
- [ ] `label` = clé de traduction (jamais de texte direct)
- [ ] `this._registerSubscription()` sur toutes les subscriptions
- [ ] `requestState.asked()` / `requestState.completed()` pour les états de chargement
- [ ] `requestState.onError(status, message)` dans le callback `error:` du subscribe
- [ ] Template encapsulé avec `ta-loader` > `ta-error` > `ta-empty` (dans cet ordre)
- [ ] `LoaderComponent`, `ErrorComponent`, `EmptyComponent` importés si `ta-loader`, `ta-error` ou `ta-empty` utilisés
- [ ] `HandleSimpleRequest` vs `HandleComplexRequest` : utiliser la bonne selon le besoin
- [ ] `standalone: true` sur tous les nouveaux composants
- [ ] `selector: ''` sur les pages (pas de sélecteur HTML pour les routes)
- [ ] Modales : `XxxModal extends TaBaseModal<In, Out>` + `ModalState` côté parent + `<ta-modal>` embarqué ; jamais `MatDialog`, jamais `isModalOpen = signal(false)` + inputs/outputs ad hoc
- [ ] Panneaux latéraux : utiliser `<ta-layout-full-panel>` avec slots `[panel-content]` et `[panel-footer]`
- [ ] `this.` devant toutes les variables/méthodes dans les templates HTML
- [ ] Ordre des membres : signal inputs/outputs / `viewChild()` → publics → readonly → getters → services privés → constructor → lifecycle → méthodes publiques → méthodes privées
- [ ] Suffixe de classe : `Page` pour les routes, `Component` pour les réutilisables, `Modal` pour les dialogues
- [ ] Propriétés/méthodes privées préfixées par `_`
- [ ] Services injectés : `private readonly`
- [ ] Aucune assertion non-null `!` dans les templates → `@if (…; as x)`
- [ ] Dates : formats prédéfinis (`shortDate`, `fullDate`…) ou `ta-hour-date-line` / `ta-time-ago` / `ta-duration` ; aucun motif à la main ni locale en argument
- [ ] Variantes de composant via `[ngClass]="this.getClass()"` + SCSS, pas de `host: { '[class.x]' }`
- [ ] Commentaires : aucun par défaut, une seule ligne maximum quand c'est nécessaire

**SCSS :**

- [ ] Aucun `var(--ta-…)` écrit à la main (avec ou sans repli) → `common.get-var(...)`
- [ ] Aucune réassignation `--ta-xxx: …` sur un composant enfant → variante du composant
- [ ] Aucune couleur hex / `rgb()` / `rgba()` → jeton (`surface.veil` pour un voile sur fond sombre)
- [ ] Aucun px « ajusté » (`11px`, `22px`) → `space` ou jeton `components.<composant>` ajouté dans `_vars.scss`
- [ ] Aucun `font-family` / `font-size` / `font-weight` / `letter-spacing` à la main → `fonts.*`
- [ ] Aucun `display: flex` + `flex-direction` à la main → `flex.*`
- [ ] Aucun `::ng-deep`, aucun `@media` brut
- [ ] `<button>` natif : uniquement les deux exceptions actées (`ta-files-preview-modal`, toolbar `@ta/wysiswyg`)

---

