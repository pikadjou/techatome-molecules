# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is **Techatome Molecules** (internally called "Taelot"), an Angular monorepo that follows a micro-library architecture pattern. The project is managed using Nx and Angular CLI, containing 20+ specialized Angular libraries that can be used independently or together to build applications.

The repository uses the `@ta/` namespace for all published packages and follows a structured approach to component library development with Storybook for documentation and testing.

## Common Development Commands

### Dependencies & Setup

```bash
yarn install                    # Install all dependencies
yarn checkfiles                 # Verify installed dependencies
```

### Development & Building

```bash
yarn start                      # Start main application dev server
yarn start-local                # Start with local environment config
yarn build                     # Clean every .build, then build all libraries in dependency order (Nx)
yarn watch                     # Alias of watch:lib (rebuilds affected libraries, no dev server)
```

### Library Development

```bash
nx run-many --target=build --all          # Build every library, in dependency order
nx run @ta/[LibName]:build                # Build one library and whatever it depends on
ng build @ta/[LibName]                    # Build one library alone, without its dependencies
yarn watch:lib                            # Rebuild only the libraries affected by each change
```

### Quality Assurance

```bash
yarn lint                       # ESLint (flat config, prefix ta) on projects/, src/ and tests/
yarn lint:fix                   # Same, with auto-fix
yarn prettier                   # Format all files with Prettier 3 (prettier.config.mjs)
yarn prettier:check             # Check formatting only
ng test                        # Run Karma tests for main app
ng test @ta/[LibName]          # Run tests for specific library
```

### Documentation & Stories

```bash
yarn storybook                  # Start Storybook dev server on port 6006
yarn build-storybook           # Build Storybook for production
```

### Publishing (Nx-managed)

```bash
yarn version                    # Bump versions for all packages
yarn publish                    # Publish packages to npm registry
```

### Cleanup

```bash
yarn clean                      # Remove all .build folders, node_modules, and lock files
```

## Architecture Overview

### Multi-Library Structure

The project is organized into specialized libraries under the `projects/` directory:

- **Core Libraries**: `@ta/core`, `@ta/server`, `@ta/services`, `@ta/utils`
- **UI Components**: `@ta/ui`, `@ta/icons`, `@ta/styles`, `@ta/menu`, `@ta/notification`
- **Form System**: `@ta/form-basic`, `@ta/form-input`, `@ta/form-model` (specialized form handling)
- **Feature Libraries**: `@ta/charts`, `@ta/wysiswyg`, `@ta/translation`, `@ta/features`
- **File Management**: `@ta/files-basic`, `@ta/files-extended`
- **Configuration**: `@ta/eslint-config`, `@ta/prettier-config`
- **Testing**: `@ta/testing`
- **Integration**: `@ta/capacitor`, `@ta/cms`, `@ta/user`

### Dependency Graph (build order)

```
Layer 0:  @ta/styles, @ta/charts, @ta/testing, @ta/eslint-config, @ta/prettier-config
Layer 1:  @ta/icons
Layer 2:  @ta/utils
Layer 3:  @ta/server
Layer 4:  @ta/translation
Layer 5:  @ta/capacitor
Layer 6:  @ta/ui
Layer 7:  @ta/menu, @ta/notification
Layer 8:  @ta/services
Layer 9:  @ta/wysiswyg
Layer 10: @ta/form-model
Layer 11: @ta/files-basic
Layer 12: @ta/form-input, @ta/files-extended
Layer 13: @ta/form-basic, @ta/cms, @ta/user
Layer 14: @ta/core, @ta/features
```

Computed from the libraries' `package.json` on 2026-11-24; `nx graph` is the source of truth.

### Build Output: `.build` (local) vs `dist` (versioned)

- Libraries build into `projects/<lib>/.build/` (git-ignored). The root `tsconfig.json` maps
  `@ta/<lib>` straight to that folder.
- `projects/<lib>/dist/` stays versioned because consumer projects (bailo, subsidia…) embed this
  repo as a git submodule and read `dist` without compiling. Only `.github/workflows/build-libs.yml`
  writes it: on every push to `develop` or `main` it builds, copies `.build` → `dist` and pushes an
  extra commit `chore(dist): build <sha>` whose `Dist-Source:` trailer names the source commit —
  history is never rewritten. (`git log -1 --format=%B` in a submodule tells which sources its dist come from.)
- Consequence: local rebuilds never touch tracked files, so diffs and PRs only show sources.
  Never stage `dist/` by hand.

### Package Management

- Uses **Nx** for task orchestration (graph, ordering, caching) over Yarn workspaces
- The dependency graph is read from each library's `package.json` — `analyzeSourceFiles`
  is off in `nx.json`: the `@ta/ui` stories import `@ta/menu` while `menu → ui`, which Nx
  would report as a cycle. A library that gains a dependency must therefore declare it in its `package.json`,
  or Nx will build it too early.
- All packages follow the `@ta/` namespace convention
- Each library has its own `package.json`, `ng-package.json`, and TypeScript configurations
- Dependencies are managed at both root and individual library levels

### Angular Configuration

- **Main Application**: "Taelot" - serves as the demo/development application
- **Library Prefix**: All components use `ta-` prefix
- **Build System**: Angular CLI with ng-packagr for library building
- **Testing**: Karma + Jasmine for unit tests
- **Linting**: ESLint with Angular-specific rules

## Coding Conventions

### Component Rules

1. **`standalone: true`** - no NgModules for components
2. **Signal inputs**: `input<T>()` or `input.required<T>()` - not the `@Input()` decorator
3. **Base classes**: extend `TaBaseComponent` from `@ta/utils` (or `TaAbstractInputComponent` for form inputs).
   Only exception: a purely presentational component (no subscription, no request, no routing) may stay without a base class
4. **Selector prefix**: always `ta-` (e.g., `ta-button`, `ta-user-card`)
5. **Angular control flow**: use `@if`, `@for`, `@switch` - not `*ngIf`, `*ngFor`
6. **Subscription management**: always use `this._registerSubscription()` from base class
7. **Request states**: use `this.requestState` from base class for loading/error states
8. **Content projection**: prefer `<ng-content>` over complex template inputs
9. **Outputs**: `output<T>()` - not `@Output()` / `EventEmitter`
10. **Queries**: `viewChild()` / `viewChildren()` / `contentChild()` - not `@ViewChild()` / `@ContentChild()`
11. **Host bindings**: `host: { '(event)': '…', '[attr.x]': '…' }` metadata - not `@HostListener` / `@HostBinding`
12. **Styles**: `styleUrl: './x.scss'` (singular), never `styleUrls: [...]`
13. **Logs**: `Logger` from `@ta/server` - not `console.*`
14. **Secrets**: never hardcode API keys; the host application injects them (`provideGoogleMaps({ apiKey })`, `provideForm({ googleMapsApiKey })`)

### Import Ordering

Always separate imports into groups with blank lines:
```typescript
// 1. Angular
import { Component, input } from '@angular/core';

// 2. External libraries
import { TranslateModule } from '@ngx-translate/core';
import { BehaviorSubject, Observable } from 'rxjs';

// 3. @ta/ libraries
import { FontIconComponent } from '@ta/icons';
import { ButtonComponent } from '@ta/ui';
import { TaBaseComponent } from '@ta/utils';

// 4. Local/relative imports
import { MyLocalService } from '../services/my-local.service';
```

### SCSS Rules

```scss
// Import the shared mixins you use
@use "ta/utils/mixins/common";
@use "ta/utils/mixins/flex";
@use "ta/utils/mixins/fonts";
@use "ta/utils/mixins/text";
@use "ta/utils/mixins/mediaQueriesRanges" as mq;

.my-component {
  // Colors via design tokens
  color: common.get-var(text, primary);
  background: common.get-var(surface, primary);
  border: 1px solid common.get-var(border, secondary);
  border-radius: common.get-var(radius, rounded);

  // Spacing (8px grid: xs=4, sm=8, md=16, lg=24, xl=32, xxl=48)
  padding: common.get-var(space, md);
  margin-bottom: common.get-var(space, sm);
  gap: common.get-var(space, sm);

  // Typography
  @include fonts.fontSizeBody(md);      // Body medium
  @include fonts.fontSizeHeader(h2);    // H2 style
  @include fonts.fontSizeKey(lg);       // Display large

  // Flexbox
  @include flex.flex-column();
  @include flex.align-center();
  @include flex.space-between();

  // Text utilities
  @include text.text-overflow();        // Ellipsis
  @include text.text-line-limit(2);     // Clamp to 2 lines

  // Responsive
  @include mq.from(768px) { /* desktop styles */ }
}
```

**Key color tokens:** `common.get-var(brand, 500)`, `common.get-var(text, primary/secondary)`, `common.get-var(surface, primary/secondary)`, `common.get-var(border, primary/secondary)`, `common.get-var(icon, primary/secondary)`; nested keys take a third argument: `common.get-var(text, brand, primary)`, `common.get-var(surface, hover, primary)`, `common.get-var(semantic, red/green/orange)`

### CSS Utility Classes (available in templates)

```html
<!-- Flexbox -->
<div class="flex-row g-space-md align-center">
<div class="flex-column g-space-sm">
<div class="space-between full-width">
<div class="flex-full">  <!-- flex: 1 1 100% -->

<!-- Spacing (xs/sm/md/lg/xl/xxl/xxxl) -->
<div class="p-space-md">      <!-- padding -->
<div class="m-space-sm">       <!-- margin -->
<div class="px-space-lg">      <!-- padding-left + right -->
<div class="mt-space-xl">      <!-- margin-top -->
<div class="g-space-md">       <!-- gap -->
<div class="mx-a">             <!-- margin auto horizontal -->

<!-- Grid (12 columns, responsive: sm-/md-/lg-/xl- prefixes) -->
<div class="grid">
  <div class="one-half md-full">     <!-- 50% desktop, 100% mobile -->
  <div class="one-third lg-one-half"> <!-- 33% large, 50% medium -->
</div>

<!-- Text -->
<span class="tt-u">UPPERCASE</span>
<span class="ta-c">Centered text</span>
<span class="tov-e">Truncated with ellipsis...</span>

<!-- Border radius -->
<div class="bdr-radius-rounded">  <!-- 10px radius -->
```

### Base Class Helpers (from TaAbstractComponent)

**RequestState** - async operation state machine:
```typescript
this.requestState.asked();          // Start loading
this.requestState.completed();      // Stop loading
this.requestState.onError(500, 'msg'); // Set error
this.requestState.isLoading();      // boolean, read from the `loading` signal
this.requestState.clean();          // Reset all
// In template: <ta-loader [isLoading]="this.requestState.isLoading()">
```

**BreakpointDetection** - responsive breakpoints:
```typescript
this.breakpoints.isMobile    // sync: < 576px
this.breakpoints.isDesktop   // sync: >= 1200px
this.breakpoints.isLessThanMD  // sync: < 992px (XS + SM + MD ranges)
this.breakpoints.isMoreThanLG$ // Observable<boolean>: >= 1200px
```
Breakpoints: XS(0-575), SM(576-767), MD(768-991), LG(992-1199), XL(1200-1399), XXL(1400+)

### Service Rules

- `@Injectable({ providedIn: 'root' })` for singletons
- Use the `inject()` function, not constructor injection
- Prefix the class name with `Ta` (e.g., `TaAuthService`)
- Return `Observable<T>`, never Promises
- Use `Logger.LogInfo()` / `Logger.LogError()` from `@ta/server`
- Use private `_` prefix for services and methods: `private _myService = inject(MyService)`

### Form System Architecture

```
@ta/form-model  → InputBase<T>, InputTextBox, InputChoices, etc. (data models)
@ta/form-input  → TaAbstractInputComponent<M> (UI components rendering each type)
@ta/form-basic  → <ta-form> container that renders inputs dynamically
```

**Quick form example:**
```typescript
const inputs = [
  new InputPanel({
    key: 'info', label: 'form.info', containerClass: ['highlight-title'],
    contentClass: 'flex-column g-space-md',
    children: [
      new InputTextBox({ key: 'name', label: 'form.name', validators: [Validators.required], value: data?.name }),
      new InputEmail({ key: 'email', label: 'form.email', value: data?.email }),
      new InputDropdown({ key: 'role', label: 'form.role', options: of([{ id: 'admin', name: 'Admin' }]) }),
    ]
  }),
];
// Template: <ta-form [inputs]="inputs" (valid)="onSubmit($event)"></ta-form>
```

**InputBase<T> runtime API:** `input.value` (get/set), `input.changeValue$` (Subject), `input.formControl`, `input.disable()`, `input.enable()`, `input.destroy()`

### GraphQL (via @ta/server)

- Use `createQuery<T>()` for every read query; paginate with `paging: { mode: 'offset', skip }` (`totalCount` + `items`)
  or `paging: { mode: 'cursor', first, after }` (Relay `pageInfo` + `nodes`, flatten with `toPage()`); query-specific
  arguments go in `args: { name: { type: 'Boolean!', value } }`
- Use `createMutation(name, { argument, type, value, props })` + `mutateBuilder` for single-argument mutations; fall back to `gql` + `GraphMutationPayload` + `mutate` only for several arguments
- Use `TaGraphService` methods: `fetchQueryList`, `fetchQuery`, `fetchQueryPaged`, `mutate`, `mutateBuilder`
- Filter with `WhereType<T>`: `{ field: { eq: value } }`, `{ field: { contains: str } }`
- Order with `OrderType<T>`: `{ field: 'ASC' | 'DESC' }`

### Translation Keys

Pattern: `<library>.<feature>.<element>.<action>`
Files: `projects/<lib>/src/i18n/{en,fr,de,nl}.json`
Usage: `{{ 'key' | translate }}` or `TranslateService.instant('key')`

## Component Catalog Quick Reference

### @ta/ui - UI Components (60+)
**Basic**: `ButtonComponent`, `BadgeComponent`, `LabelComponent`, `TextComponent`, `LinkComponent`, `TitleComponent`, `BannerComponent`
**Buttons**: `ActionButtonComponent`, `DualButtonComponent`, `ButtonToolComponent`
**Display**: `BooleanIconComponent`, `CivilityComponent`, `CriticityComponent`, `CultureComponent`, `DurationComponent`, `TimeAgoComponent`, `TrigramComponent`, `UserLogoComponent`, `UsersListComponent`, `AddressComponent`, `ContactInformationComponent`, `MegaoctetComponent`
**Progress**: `ProgressComponent`, `ProgressCircleComponent`, `ProgressBarDataComponent`, `RatingComponent`
**Interactive**: `TaExpansionPanelComponent`, `ExpandableTextComponent`, `ToggleCardComponent`
**Notification**: `ToastComponent`, `NotificationBadgeComponent`, `BulletComponent`
**Layout**: `LayoutPageComponent`, `LayoutHeaderComponent`, `LayoutHeaderDefaultComponent`, `LayoutHeaderLogoComponent`, `LayoutTitleComponent`, `LayoutContentComponent`, `LayoutNavComponent`, `LayoutSideComponent`, `LayoutSideContentComponent`, `LayoutSideCtaComponent`, `LayoutPanelComponent`, `LayoutFullPanelComponent`, `LayoutFlexComponent`, `LayoutModalComponent`, `TemplateModalContainerComponent`, `LayoutWithBottomNavComponent`, `LayoutWithPanelComponent`
**Container**: `LoaderComponent`, `EmptyComponent`, `ErrorComponent`, `SwiperLightComponent`, `ContainerValidationComponent`, `ValidationModal`
**Card**: `CardComponent`, `CardHeaderComponent`, `CardTitleComponent`, `CardSubtitleComponent`, `CardContentComponent`, `CardCtaComponent`, `CardImageComponent`, `CardTagComponent`, `DashboardCardComponent`
**List**: `ListContainerComponent`, `ListElementComponent`, `ListTitleComponent`, `ListSubTitleComponent`, `ListTagComponent`, `ListExtraInformationComponent`
**Overlay**: `TaOverlayPanelComponent`, `TaDefaultPanelComponent`, `TaOverlayService`
**Swiper**: `SwiperComponent`
**Tree**: `TaTreeContainerComponent`, `TaTreeItemComponent`, `TaTreeChildrenComponent`

### @ta/icons
`FontIconComponent` (`ta-font-icon`), `LocalIconComponent` (`ta-local-icon`), `MaterialIconComponent` (`ta-material-icon`)
`TaIconType` enum (100+ icons), `TaIconsService`, `isFontIcon()`, `isLocalIcon()`, `getFontIcon()`

### @ta/form-input - 24 Input Components
`TextBoxComponent`, `TextareaComponent`, `DropdownComponent`, `InputChoicesComponent`, `CheckboxComponent`, `RadioComponent`, `DatePickerComponent`, `TimePickerComponent`, `SliderComponent`, `ToggleComponent`, `SwitchComponent`, `ColorPickerComponent`, `RatingComponent`, `InputPhoneComponent`, `SearchFieldComponent`, `WysiswygComponent`, `UploadComponent`, `InputImageComponent`, `InputImagesComponent`, `InputLogoComponent`, `InputSchemaComponent`, `CultureComponent`, `ComponentInputComponent`, `LabelComponent`

### @ta/form-model - 25+ Input Models
`InputBase<T>`, `InputTextBox`, `InputTextarea`, `InputEmail`, `InputPassword`, `InputPhone`, `InputNumber`, `InputDropdown`, `InputChoices`, `InputCheckBox`, `InputRadio`, `InputDatePicker`, `InputTimePicker`, `InputSlider`, `InputSwitch`, `InputColorPicker`, `InputRating`, `InputUpload`, `InputImages`, `InputLogo`, `InputWysiswyg`, `InputSchema`, `InputAddress`, `InputCulture`, `InputComponent`, `InputPanel`, `InputLabel`, `InputDynamic`, `InputTranslation`
Validators: `phoneValidator()`, `slugValidator()`

### @ta/form-basic
`FormComponent` (`ta-form`), `InputsComponent` (`ta-inputs`), `EditFieldComponent` (`ta-edit-field`)

### @ta/form-input provider
`provideForm({ googleMapsApiKey })` - Google Places key for the address autocomplete

### @ta/core
`FiltersContainerComponent`, `FilterContainerComponent`, `FilterDisplayerComponent`, `FiltersTagComponent`, `SearchDisplayerComponent`, `SearchHistoryDisplayerComponent`, `TextToClipboardComponent`, `MapComponent`
Providers: `provideGTM()`, `provideGoogleMaps({ apiKey, libraries? })` (token `TA_GOOGLE_MAPS_CONFIG`)

### @ta/server
`TaGraphService`, `TaServerSevice` (sic), `TaServerErrorService`, `TaBaseService`, `Logger`, `TaStrapiService`, `TaBaseStrapiService`, `CacheInterceptor`
Helpers: `createQuery<T>()` (offset or cursor paging), `createMutation()`, `toPage()`, `appendPage()`, `HandleSimpleRequest<T>`, `HandleComplexRequest<T>`
Types: `GraphPayload`, `GraphMutationPayload`, `GraphMutationBuilderPayload`, `GraphQueryInput<T>`, `WhereType<T>`, `OrderType<T>`, `GraphReponsePaged<T>`, `GraphEndpoint`, `IGraphConfig`
Providers: `provideServer()`, `provideStrapi()`

### @ta/utils
**Classes**: `TaAbstractComponent`, `TaBaseComponent`, `TaBasePage`, `TaBaseModal<In, Out>` (modal content: `modalState` input, `closeEvent` output, `isOpen()` / `confirm()` / `dismiss()`)
**Helpers**: `SubscriberHandler`, `RequestState`, `ModalState<In, Out>` (signals `open` / `input` / `output`, `asked()` / `completed()` / `dismissed()`), `BreakpointDetection`, `HorizontalScroll`
**Directives**: `StopPropagationDirective`, `DndDirective`, `LetDirective`, `OnRenderDirective`, `TypedTemplateDirective`
**Pipes**: `FileSizePipe`, `JoinPipe`, `PluralTranslatePipe`, `SafePipe`
**Functions**: `isNonNullable()`, `getUniqueArray()`, `toArray()`, `filterNonNullableItems()`, `capitalizeFirstLetter()`, `isURL()`, `newGuid()`, `merge()`, `compare()`, `getModifiedValues()`, `copyTextToClipboard()`, `isLight()`, `extractEnum()`, `fullName()`, `compressImage()`, `downloadFile()`, `octetsToMo()`, `search()`, `sort()`, `createRange()`, `percentage()`, `roundToDecimal()`
**Types**: `Civility`, `Culture`, `EFileExtension`, `FileData<T>`, `FileType`, `MessageLevel`, `RecursivePartial<T>`
**Services**: `TaReadOnlyContextService`, `TaSharedMenuService`, `TaAddressLookupService`

### @ta/notification
`NotificationBoxComponent`, `NotificationInlineComponent`, `BulletComponent`
`TaNotificationService`, `ENotificationCode` enum

### @ta/translation
`TranslatePipe`, `TranslateDirective`, `TaTranslationService`, `TaTranslationRegistryService`, `TaLazyTranslationService`, `TaAbstractTranslationModule`

### @ta/menu
`MenuComponent`, `MenuItemComponent`, `MainMenuComponent`, `NavigationComponent`, `ContextMenuComponent`, `BottomSheetTemplateBasicComponent`, `BottomSheetTemplateGenericComponent`
Models: `Menu`, `MenuBase`, `MenuIcon`, `MenuAction`

### @ta/services
`TaDocumentsService`, `TaProjectsService`, `TaNetworkService`, `TaConfigurationService` (+ `TaSharedMenuService` re-exported from `@ta/utils`)
DTOs: `TranslatedEnumeration`, `User`, `Picture`, `DocumentDto`, `FileType`, `Project`, `ProjectStatus`

### @ta/features
`TaGridComponent`, `TaGridContainerComponent`, `TaGridFormComponent`, `TaGridSearchComponent`, `TaGridTagsComponent`, `TaGridControlComponent`
Types: `ParameterType` enum, `ColMetaData<T>`, `Preset`

### @ta/charts
`TaChartBarComponent`, `TaChartLineComponent`, `TaChartDoughnutComponent`, `TaChartMixedComponent`, `TaChartPieComponent`

### @ta/files-basic
`FileListComponent`, `FileEditComponent`, `DocumentsListComponent`

### @ta/files-extended
`FilesDisplayComponent`, `UploadComponent`, `TaUploadDocumentFormService`

### @ta/user
`LoginCardComponent`, `LoginRedirectComponent`, `SignRedirectComponent`, `MyAccountComponent`, `GuardComponent`, `SwitchLanguageCtaComponent`

### @ta/cms
`CmsComponent`, `SaleComponent`, `TaCmsService`

### @ta/capacitor
`TaDeviceInfoService`, `TaDeviceNetworkService`, `TaDevicePositionService`, `TaPwaService`

## Library File Paths

| Library | Source Path |
|---------|-------------|
| `@ta/ui` | `projects/ui/src/lib/` |
| `@ta/core` | `projects/core/src/lib/` |
| `@ta/server` | `projects/server/src/lib/` |
| `@ta/services` | `projects/services/src/lib/` |
| `@ta/utils` | `projects/utils/src/lib/` |
| `@ta/icons` | `projects/icons/src/lib/` |
| `@ta/styles` | `projects/styles/src/` |
| `@ta/form-model` | `projects/form/form-model/src/lib/` |
| `@ta/form-input` | `projects/form/form-input/src/lib/` |
| `@ta/form-basic` | `projects/form/form-basic/src/lib/` |
| `@ta/notification` | `projects/notification/src/lib/` |
| `@ta/translation` | `projects/translation/src/lib/` |
| `@ta/menu` | `projects/menu/src/lib/` |
| `@ta/charts` | `projects/charts/src/lib/` |
| `@ta/user` | `projects/user/src/lib/` |
| `@ta/cms` | `projects/cms/src/lib/` |
| `@ta/files-basic` | `projects/files/files-basic/src/lib/` |
| `@ta/files-extended` | `projects/files/files-extended/src/lib/` |
| `@ta/features` | `projects/features/src/lib/` |

## Do's and Don'ts

### DO
- Use `input()` signal API for all new component inputs
- Extend `TaBaseComponent` for any new component, except purely presentational ones (see Component Rules, 3)
- Use `common.get-var()` for all style values
- Use `_registerSubscription()` for every subscription
- Export from `public-api.ts` at every level
- Keep i18n files in sync (en, fr, de, nl)
- Use `inject()` for dependency injection in services

### DON'T
- Use `@Input()` decorator (deprecated pattern in this project)
- Use `*ngIf` or `*ngFor` (use `@if`, `@for` control flow)
- Hardcode colors, spacing, or fonts in SCSS
- Create NgModules (use standalone components)
- Use constructor injection (use `inject()` function)
- Import from dist/ or .build/ folders (always import from `@ta/<lib>`)
- Hardcode API keys or secrets in a library (the host app provides them through a provider config)
- Build or commit `projects/**/dist` by hand (only the CI writes them, see "Build Output" above)
- Forget to clean up subscriptions (base class handles it via ngOnDestroy)

## Development Workflow

### Creating New Libraries

Follow the documented process in README.md:

1. Generate library: `ng g lib [LibName]`
2. Update `ng-package.json` dest to `'.build'`
3. Update `package.json` name to `'@ta/[LibName]'`
4. Add build scripts to package.json
5. Update angular.json project references (the `test` target needs `"include": ["../../../tests/[LibName]/**/*.spec.ts"]`, one more `../` for nested libs)
6. Update tsconfig path mappings: `@ta/[LibName]` → `projects/[LibName]` **and** `@lib/[LibName]/*` → `projects/[LibName]/src/lib/*`
7. Point the library's `tsconfig.spec.json` at `../../tests/[LibName]/**/*.spec.ts` (keep `src/**/*.d.ts`)

### Building and Testing

- Always build with dependencies: `nx run-many --target=build --all` (or `yarn build`)
- Test individual libraries: `ng test @ta/[LibName]`
- Use Storybook for component development and documentation

## Environment & Configuration

### Build Configurations

- **Production**: Optimized builds with budgets (500kb warning, 1mb error)
- **Development**: Unoptimized with source maps
- **Local**: Development mode with environment file replacement

## Testing Notes

- Karma + Jasmine for unit testing
- Storybook for component documentation and manual testing
- ESLint + Prettier for code quality
- Individual library testing is supported
- Unit specs are centralized under `tests/<lib>/`, mirroring the library's `src/lib/` tree
  (e.g. `projects/ui/src/lib/components/ui/button/button.component.ts` → `tests/ui/components/ui/button/button.component.spec.ts`).
  Never put a `.spec.ts` next to a component.
- Specs import the code under test through the `@lib/<lib>/*` alias (→ `projects/<lib>/src/lib/*`),
  e.g. `import { ButtonComponent } from '@lib/ui/components/ui/button/button.component'`.
  `@ta/<lib>` resolves to the built `.build/`, so it is only for *other* libraries. `@lib/*` is reserved for `tests/`.
- E2E specs (Playwright) live in `e2e/specs/<lib>/`
