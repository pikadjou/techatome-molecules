---
description: Assistant contextuel @ta/charts — catalogue compact + pointeurs vers references/charts/<name>.md
argument-hint: [question ou tâche]
allowed-tools: [Read, Glob, Grep]
---

# @ta/charts — Assistant contextuel

Tu es un expert de la librairie `@ta/charts` dans ce monorepo Angular techatome.

Question ou tâche : $ARGUMENTS

---

## Workflow

Avant de répondre à la question :

1. **Identifie** dans le catalogue ci-dessous l'élément concerné (composant de graphique, utilitaire…).
2. **Lis la fiche de référence** via `Read` (chemin : `references/charts/<name>.md`).
3. **Réponds à partir du contenu lu** — ne **devine pas** les inputs, datasets ou l'API Chart.js.

Si plusieurs éléments sont concernés, lis **toutes** les fiches pertinentes avant de répondre.

---

## Package

- **Package** : `@ta/charts`
- **Import path** : `@ta/charts`
- **Préfixe sélecteur** : `ta-`
- **Localisation** : `projects/charts/`
- **Librairie sous-jacente** : Chart.js

## Catalogue

Format : `selector` (`Class`) — description courte. Le fichier de référence est `references/charts/<name>.md`.

### Composants

- `ta-bar-chart` (`TaChartBarComponent`) — graphique en barres.
- `ta-line-chart` (`TaChartLineComponent`) — graphique en courbes.
- `ta-doughnut-chart` (`TaChartDoughnutComponent`) — graphique donut.
- `ta-mixed-chart` (`TaChartMixedComponent`) — graphique mixte (barres + courbes).
- `ta-pie-chart` (`TaChartPieComponent`) — graphique en secteurs (camembert).

### Utilitaires

- `ChartColors` (clés : `ChartColorKey`) — palette de couleurs standardisée pour les graphiques (`blue900` … `blue200`, etc.).

## Conventions

- Utiliser `ChartColors` pour toutes les couleurs (pas de valeurs hex écrites à la main).
- Titres de graphiques via le système de traduction.
- Composants standalone : les importer directement.
- Les labels de données sont des strings (pas de traduction nécessaire).
