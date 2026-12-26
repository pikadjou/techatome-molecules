## 0b. SCSS — VARIABLES ET CLASSES OBLIGATOIRES

Quand un token `@ta/styles` existe, on l'utilise à la place de la valeur CSS brute (pixels, couleurs hex, etc.) : un thème partenaire ne peut redéfinir que ce qui passe par un token. Toujours utiliser `common.get-var()` ou les classes utilitaires générées.

### Import obligatoire

Tout fichier `.component.scss` qui utilise des variables ou mixins `@ta/styles` doit commencer par :

### Espacement — `get-var(space, ...)`

| Valeur brute | Token obligatoire     |
| ------------ | --------------------- |
| `4px`        | `get-var(space, xs)`  |
| `8px`        | `get-var(space, sm)`  |
| `16px`       | `get-var(space, md)`  |
| `24px`       | `get-var(space, lg)`  |
| `32px`       | `get-var(space, xl)`  |
| `48px`       | `get-var(space, xxl)` |

```scss
// ✅ Correct
margin-bottom: get-var(space, xl);
padding: get-var(space, md);
gap: get-var(space, sm);

// ❌ Interdit
margin-bottom: 32px;
padding: 16px;
gap: 8px;
```

### Couleurs — `get-var(...)`

```scss
// ✅ Correct
color: get-var(text, primary);
color: get-var(text, secondary);
background-color: get-var(surface, primary);
background-color: get-var(surface, secondary);
border-color: get-var(border, primary);

// ❌ Interdit
color: #1f2245;
background-color: #f4f4f4;
border-color: #e0e0e0;
```

Tokens disponibles :

- `get-var(text, primary|secondary|tertiary|brand|invert|body|success|warning|alert)`
- `get-var(surface, default|primary|secondary|tertiary|brand|hover|invert|success|warning|alert)`
- `get-var(border, primary|secondary|brand|hover|invert|disabled|success|warning|alert)`
- `get-var(icon, primary|secondary|tertiary|brand|invert|disabled|success|alert)`

### Radius — `get-var(radius, ...)`

```scss
// ✅ Correct
border-radius: get-var(radius, minimal); // 4px
border-radius: get-var(radius, rounded); // 8px
border-radius: get-var(radius, label); // 16px
border-radius: get-var(radius, full); // 40px

// ❌ Interdit
border-radius: 4px;
border-radius: 8px;
```

### Ombres — `get-var(shadow, ...)`

La syntaxe est à **3 arguments** : `common.get-var(shadow, <couleur>, <taille>)`.

```scss
// ✅ Correct
box-shadow: common.get-var(shadow, black, sm);
box-shadow: common.get-var(shadow, black, md);
box-shadow: common.get-var(shadow, black, lg);
box-shadow: common.get-var(shadow, brand, sm);
box-shadow: common.get-var(shadow, brand, md);

// ❌ Interdit
box-shadow: get-var(shadow, black-sm); // mauvaise syntaxe (2 args au lieu de 3)
box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
```

### Jetons : uniquement `get-var()` — jamais `var(--ta-…)` ni réassignation

```scss
// ❌ Interdit : hook maison avec valeur de repli
padding: var(--ta-card-padding, #{common.get-var(space, md)});

// ❌ Interdit : réassignation d'un jeton d'un composant enfant depuis le parent
ta-label {
  --ta-label-radius: #{common.get-var(radius, pill)};
  --ta-label-background: #{common.get-var(surface, secondary)};
}

// ✅ Correct : le jeton, et une variante du composant pour le besoin du parent
padding: common.get-var(components, card, padding);
<ta-label shape="pill" type="neutral">3</ta-label>
```

- Lire un jeton : `common.get-var(...)`. Produire son nom : `common.get-var-name(...)`. Rien d'autre.
- Un composant ne se retouche jamais depuis l'endroit qui l'utilise (ni `::ng-deep`, ni `--ta-*` sur un ancêtre). Le besoin passe par ses entrées (`type`, `size`, `shape`, `variant`…) ; s'il n'existe pas, on ajoute la variante au composant.
- **Jeton manquant → on l'ajoute dans `_vars.scss`**, map `components.<composant>` (ex. `components.tab-bar.pill.padding-vertical`, `components.lightbox.background`). Jamais de valeur brute dans un `.component.scss`.

### Couleurs : aucun hex, `rgb()`, `rgba()`

```scss
// ❌ Interdit — y compris les voiles translucides et les couleurs « proches » de la marque
background: #0b1426;
border: 1px solid rgba(255, 255, 255, 0.14);

// ✅ Correct
background: common.get-var(components, lightbox, background); // = brand 900
border: 1px solid common.get-var(surface, veil, md); // voile blanc sur surface sombre
```

`surface.veil` : `xs` (0.04) · `sm` (0.08) · `md` (0.14) · `lg` (0.2). Une couleur dérivée (scrim, dégradé) se
définit dans `_vars.scss` avec `color.change(map.get($brand, 900), $alpha: …)`.

### Typographie : mixins `fonts.*`, on ne change pas la police

```scss
// ❌ Interdit
font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
font-size: 13px;
font-weight: 600;
letter-spacing: 0.06em;

// ✅ Correct
@include fonts.fontSizeBody(sm); // taille + graisse
@include fonts.fontSizeBody(sm, true); // bold
font-family: common.get-var(font, display, family); // seule autre famille admise : celle du thème
```

### Flexbox : mixins `flex.*`

```scss
// ❌ Interdit
display: flex;
flex-direction: column;

// ✅ Correct
@include flex.flex-column();
@include flex.space-between();
@include flex.align-center();
```

### Classes utilitaires — à préférer aux styles inline

Utiliser les classes CSS utilitaires dans les templates **plutôt que de créer des règles SCSS custom** pour des besoins communs.

**Flexbox :**

```html
<div class="space-between">
  <!-- justify-content: space-between -->
  <div class="align-center">
    <!-- align-items: center -->
    <div class="flex-column">
      <!-- flex-direction: column -->
      <div class="flex-row">
        <!-- flex-direction: row -->
        <div class="flex-full">
          <!-- flex: 1 1 100% -->
          <div class="full-width"><!-- flex: 1; width: 100% --></div>
        </div>
      </div>
    </div>
  </div>
</div>
```

**Espacements :**

```html
<div class="p-md">
  <!-- padding: 16px -->
  <div class="m-lg">
    <!-- margin: 24px -->
    <div class="g-sm">
      <!-- gap: 8px -->
      <div class="mt-xl">
        <!-- margin-top: 32px -->
        <div class="px-md py-sm">
          <!-- padding horizontal + vertical -->
          <div class="ml-a"><!-- margin-left: auto --></div>
        </div>
      </div>
    </div>
  </div>
</div>
```

**Couleurs :**

```html
<div class="bgc-surface-primary">
  <span class="text-color-secondary"> <i class="icon-color-brand-primary"></i></span>
</div>
```

**Typographie :**

```html
<span class="ta-c">
  <!-- text-align: center -->
  <span class="tt-u">
    <!-- text-transform: uppercase -->
    <span class="tov-e"> <!-- text-overflow: ellipsis --></span></span
  ></span
>
```

### Mixins media queries

```scss
// ✅ Correct
@include from(md) { ... }
@include to(sm) { ... }
@include between(sm, lg) { ... }

// ❌ Interdit
@media (min-width: 768px) { ... }
```

### Règle générale

> **Ne jamais écrire une valeur CSS brute qui correspond à un token `@ta/styles`.** En cas de doute, consulter `projects/styles/src/style/_vars.scss`.

---

