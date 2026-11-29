# Suttisak.Blazor.UserInterface

Reusable Razor components, layouts, navigation, theming, and presentation building blocks for Suttisak Blazor applications.

## Component areas

- `Components/Common`: context-independent primitives.
- `Components/Marketing`: landing, product, about, contact, and campaign page building blocks.
- `Components/Navigation`: application navigation.
- `Layouts`: shared page shells.

See [`Components/Marketing/README.md`](Components/Marketing/README.md) for the Marketing API, ownership boundaries, and Razor examples.

Agents editing this project must also follow [`AGENTS.md`](AGENTS.md).

## Embedded feedback and customization (1.0.39)

Use `StatusPanel Embedded="true"` or `AsyncContent Embedded="true"` inside an
already framed container. Embedded default panels retain their headings,
messages, live regions, and recovery actions while removing the extra surface,
border, shadow, and standalone margins. Standalone presentation remains the
default, and custom async-state fragments remain application-owned.
`AppGridShell` uses embedded feedback automatically.

Appearance styles preserve `ExperienceCard.Elevated` and give validation errors
precedence over success when native browser constraints and model validation
differ. `CardMenu.Style` can override padding without `!important`.

Page spacing uses `padding-block` and `padding-inline`. Existing one- or two-value
`--app-page-padding-block` overrides continue to set page padding. For the legacy
`.app-page__intro` inset, hosts customizing the block-start padding should also
set the single-valued `--app-page-padding-block-start`; its default is `.75rem`.

## Appearance

The package includes **Standard**, **Essential**, **Quiet Luxury**, and **Nexora**. Appearance
is independent of Light/Dark/System and is remembered per browser origin.
Nexora is the default from 1.0.29 when a host does not specify a valid default.
Explicit host defaults and saved appearance choices still take precedence. Load
the appearance stylesheet below to apply the default surfaces and controls.
Shared headers, MainLayout, IdentityLayout, and PreferencesSelector expose
language and Light/Dark/System controls without appearance dropdowns, including
mobile navigation and disclosures. Applications may compose the standalone
`<AppearanceSelector />` on an explicit settings page or preview surface.
Existing saved appearance choices and the browser API remain supported.

Set a first-visit default on the host's `html` element before loading the early
bootstrap. A valid saved choice takes precedence. Without a default, Nexora is
used. Load appearance CSS after application and isolated styles:

```razor
<html data-default-appearance="nexora" data-appearance="nexora">
<head>
    <script src="@Assets["_content/Suttisak.Blazor.UserInterface/js/theme-bootstrap.js"]"></script>
    <link rel="stylesheet" href="@Assets["_content/Suttisak.Blazor.UserInterface/css/main.css"]" />
    <link rel="stylesheet" href="@Assets["app.css"]" />
    <link rel="stylesheet" href="@Assets["MyApplication.styles.css"]" />
    <link rel="stylesheet" href="@Assets["_content/Suttisak.Blazor.UserInterface/css/appearance.css"]" />
</head>
```

Quiet Luxury uses neutral emphasis by default. Applications can author
`--app-quiet-brand`, `--app-quiet-brand-soft`, and `--app-quiet-brand-border` with
explicit `light-dark(...)` values for muted brand colors. Standard and Essential
continue using the application's original brand tokens. Shared semantic status
colors retain their roles.

`AppearanceSelector` accepts optional `Id` and `Label`. The browser API
`window.suttisakAppearance.get()` / `.set("essential")` supports application-owned
settings pages; `.set(value, false)` applies a temporary preview. Invalid values
are ignored, and choices remain usable when storage is unavailable.

The earlier Playbook-only appearance study is superseded by this package
contract. Playbook retains its application palettes and gallery presentation.

### Quiet Luxury access and forms (1.0.27)

`AccessPageLayout` keeps the form primary beside an Editorial introduction. At
constrained widths, the introduction moves between the page heading and form.
Each fragment is rendered once; the main landmark covers the complete page.
The same presentation is used by `IdentityLayout` without Playbook styles.

Keep the existing `Showcase` / `LoginShowcase` slots: applications supply service
and organization identity, a short heading and description, and any supporting
copy. Prefer an `h2` for the introduction beneath the layout's page `h1`.
Organization logos remain application-owned. Place account help and privacy
links after the form in `ChildContent` or the existing Identity `LoginFooter`.
The library does not supply security claims, routes, policy, or authentication.

Quiet Luxury native fields use smaller token-based corners, visible boundaries,
lighter labels, and an outline for focus. Native input behavior, descriptions,
error/valid states, keyboard operation, forced colors, and reduced motion retain
the shared contracts. Standard and Essential keep their existing appearances.

### Nexora surfaces and access (1.0.28)

Nexora uses warm ivory and white surfaces, charcoal text, soft rectangular cards,
restrained shadows, and a charcoal dark variant. `appearance.css` imports the
separate `nexora.css` asset; keep that entry after application and isolated styles.
Existing shell, navigation, grid, forms, Experience, and Marketing components
consume the same semantic roles. Success, warning, and error retain their colors.

Accent belongs to the host. The default is warm gold; applications can replace it
without changing the appearance. Set the following on `:root` or the same
`.app-appearance-scope` element that carries `data-appearance`:

```css
:root {
    --app-nexora-accent: light-dark(#96502e, #e2ad8c);
    --app-nexora-on-accent: light-dark(#fffaf6, #241b16);
}
```

The example is a copper application palette. Primary actions, navigation,
selection, links, and focus follow it. Optional `--app-nexora-accent-soft`,
`--app-nexora-accent-border`, and `--app-nexora-accent-highlight` override the
derived selection surface, boundary, and subtle primary-button gradient.
Use explicit light/dark values and check text and control contrast when choosing
a palette. Typography continues using the shared or host-provided Latin/Thai fonts.

From 1.0.31, Nexora gives `PageHeading` and `ExperienceHeading` a responsive
display hierarchy while preserving content-driven spacing. Omit `Visual` to avoid an unused visual column;
supplied meaningful visuals wrap beneath the copy in constrained parents.
Titles use the available copy width, and eyebrow/emphasis follow the host
accent. Use PageHeading for task pages and ExperienceHeading for reader-facing
results or guidance. Nexora headings and breadcrumbs sit directly on the page background,
without a surrounding border, card surface, or shadow; actions and navigation
keep their accessible controls. The legacy `app-page__intro` surface retains
its card treatment. Other appearances retain their existing heading geometry.
Nexora uses quiet language/scheme controls and an existing panel icon for desktop
sidebar collapse. The mobile menu retains its open/close symbol and focus
behavior, and Escape from inside an open drawer restores focus to its opener.
Cards use subtle neutral boundaries, and nonvirtualized tables use
sentence-case headings and compact rows; semantic states and virtualized row
geometry remain intact.

The first-visit appearance and color mode are independent:

```html
<html data-default-appearance="nexora" data-appearance="nexora" data-default-theme="light">
```

`data-default-theme` accepts `light`, `dark`, or `system`. Missing/invalid values
keep the existing System default. A saved valid Light/Dark/System choice wins,
including an explicit System choice. The early bootstrap and interactive
ThemeSwitcher use the same default, including when storage is unavailable.

`AccessPageLayout` places the existing Showcase on the left and the form card on
the right. At constrained widths the form comes first. For a photo, put an
application-owned `<picture><img alt="" ... /></picture>` directly in Showcase
before its copy; Nexora fills the introduction panel and adds an overlay for
legible content in both modes. Use empty alt only for decorative imagery. Logos,
image selection, organization content, account actions, and routes stay in the
application. The same slot is available through IdentityLayout.ShowcaseSection.

### Shared login presentation (1.0.33)

For full-page login routes, use `AccessPageLayout LoginPresentation="true"`.
The form stays first in document order; the photo showcase sits on the left at
wide widths and follows the form in constrained parents. This opt-in composition
supersedes the earlier general access geometry for those login routes. The
existing presentation remains the default for registration and other access pages.

Applications supply `Brand`, `Title`, `Intro`, `ChildContent`, and `Showcase`.
Optional `ShowcaseBrand`, `HeaderActions`, `SupportingContent`, and `Footer` slots
keep product identity, account links, supporting copy, and credits application-owned.
Set `HeadingId` and `ShowcaseLabel` to localized route-specific values. Put a
decorative `<picture><img alt="" ... /></picture>` before the showcase copy;
use an `h2` for its heading. Retain meaningful recovery and registration links
in the form or the header actions.

Derived `IdentityLayout` implementations enable the same presentation by overriding
`LoginPresentation`, `HeadingId`, and `ShowcaseLabel`. The login heading uses
`CardKickerSection`; legacy layouts still use `CardTitleSection`. New sections
`ShowcaseBrandSection`, `HeaderActionsSection`, `SupportingContentSection`, and
`FooterSection` map to the matching slots. `CardEyebrowSection` remains the card
brand slot. See [`Layouts/README.md`](Layouts/README.md) for a host example.

`PreferencesSelector Compact="true"` renders separate native disclosures for
language and color scheme at every width. It reuses `ThemeContent` and
`LanguageContent`, accepts `HeaderThemeLabel` and `HeaderLanguageLabel`, and
groups disclosures per instance. The existing `HeaderOnly`,
`CompactHeaderPreferences`, and global header configuration remain available.
`IdentityLayout.HeaderRenderMode` remains the host's choice for interactive controls.

`AlternativeAccessGroup` takes a required accessible `Label` and `ChildContent`
containing the configured provider and passkey actions. Provider markup uses
`.login-provider-block` and `.external-login-option`; shared `AppButton` controls
align in equal tiles, and a single passkey action fills the group when no provider
option exists. The component does not change authentication or form submission.
Playbook demonstrates this composition at `access/shared-login`.

## Global CSS bundling

The package ships an opt-in MSBuild target that concatenates application global CSS into one static-web-asset file. It needs no Node.js or `package.json`. Keep the entry file and partials as source-only files, then declare their intended order in the consuming project's `.csproj`:

```xml
<PropertyGroup>
  <SuttisakBlazorBundleGlobalCss>true</SuttisakBlazorBundleGlobalCss>
  <SuttisakBlazorGlobalCssBundleOutput>wwwroot\css\app.css</SuttisakBlazorGlobalCssBundleOutput>
</PropertyGroup>

<ItemGroup>
  <SuttisakBlazorGlobalCssSource Include="wwwroot\css\app.source.css" />
  <SuttisakBlazorGlobalCssSource Include="wwwroot\css\components\_forms.css" />
  <SuttisakBlazorGlobalCssSource Include="wwwroot\css\themes.css" />
</ItemGroup>
```

Reference only `app.css` from the host page. Source items aren't published, and the bundled output is a normal Static Web Asset.

For immutable URLs, use the host's static-asset fingerprinting mechanism. ASP.NET Core-hosted applications should use `MapStaticAssets` and resolve links through `@Assets[...]`. A standalone Blazor WebAssembly publish doesn't rewrite CSS links to fingerprinted filenames. Use a version query string instead (for example, `app.css?v=1.0.9`) and change it whenever the bundled CSS changes, provided the deployment/CDN includes query strings in its cache key.

## Marketing quick start

```razor
@using Suttisak.Blazor.UserInterface.Components.Marketing

<MarketingPage SkipTarget="features" SkipText="Skip to features">
    <MarketingHero Title="Product name" Description="Product outcome">
        <Actions>
            <MarketingActionLink Href="/login">Sign in</MarketingActionLink>
        </Actions>
    </MarketingHero>
</MarketingPage>
```

The application remains responsible for copy, localization, routes, authorization, and product assets.

## HTTP status route adapters

### `StatusPage`

`StatusPage` is the reusable visual and semantic composition for status-like
pages, including application-owned custom error, maintenance, and access
states. It owns the responsive status visual, heading relationship,
reduced-motion behavior, and inferred `region`/`alert` live-region semantics;
the consuming application owns branding and content through named slots.

```razor
@using Suttisak.Blazor.UserInterface.Routing

<StatusPage Code="maintenance"
           Variant="StatusPageVariant.Status"
           Eyebrow="PLANNED MAINTENANCE"
           Title="We’ll be back shortly."
           Description="The workspace is being updated. Your data is safe.">
    <BrandContent><img src="/assets/logo.svg" alt="Product name" /></BrandContent>
    <Actions>
        <a href="/">Return to home</a>
    </Actions>
    <SupplementaryContent>
        <p>Support reference: MAINT-2025</p>
    </SupplementaryContent>
</StatusPage>
```

Use `VisualContent` to replace the default ornament, and `FooterContent` for
structured footer markup. Supply `HeadingId`, `Role`, or `AriaLive` only when
the host needs explicit relationships or live-region behavior.

The package includes a source generator that places the shared status routes in
the consuming application's assembly. Add the generator as an analyzer when
using a local project reference, then request the routes once:

```csharp
[assembly: GenerateStatusRouteAdapters(
    Namespace = "MyApp.Generated",
    LayoutType = typeof(MainLayout))]
```

It generates `/forbidden`, `/not-found`, `/Error`, and the middleware target
`/status/{StatusCode:int}`. The application's existing `Router` discovers these
components through its normal `AppAssembly`; no additional route assembly is
required. Set `ExcludedPages` to any of `Forbidden`, `NotFound`, `Error`, or
`StatusCode` when an application owns that route.

Configure ASP.NET Core to re-execute status responses through the generated
parameterized route:

```csharp
app.UseStatusCodePagesWithReExecute(
    "/status/{0}",
    createScopeForStatusCodePages: true);
```

Customize the generated pages from the application without editing generated
code. This keeps routing in the generator while brand, copy, links, and support
guidance remain application-owned and ready for localization:

```csharp
builder.Services.AddSuttisakStatusRoutes(options =>
{
    options.BrandName = "AudiogramIQ";
    options.LogoUrl = "/assets/icons/logo.png";
    options.HomeHref = "/";

    options.NotFound.Title = "We couldn't find that hearing record.";
    options.NotFound.Message = "Check the address or return to your workspace.";

    options.Error.Title = "The report could not be prepared.";
    options.Error.Message = "Try again. If it continues, send the reference below to support.";
    options.Error.PrimaryActionLabel = "Try again";
});
```

`Forbidden`, `NotFound`, `Error`, and `Default` each expose `Eyebrow`, `Title`,
`Message`, action labels and destinations, and `FooterText`. The 500 primary
action reloads the current URL by default; set `RetryPrimaryAction = false` and
`PrimaryActionHref` to replace that behavior. Set `ShowRequestId = false` when
an application must not expose an incident reference.

## Design token contract (0.14.0)

Every application imports `wwwroot/css/main.css` and overrides semantic tokens only. Component styles must not contain product colors.

| Role | Tokens |
|---|---|
| Brand | `--app-brand`, `--app-on-brand`, `--app-brand-secondary`, `--app-accent` |
| Brand support | `--app-accent-soft`, `--app-accent-border`, `--app-brand-soft`, `--app-brand-secondary-soft` |
| Surfaces | `--app-background`, `--app-surface`, `--app-surface-muted`, `--app-surface-hover` |
| Glass | `--app-glass-surface`, `--app-glass-surface-strong`, `--app-glass-border`, `--app-glass-shadow` |
| Content | `--app-foreground`, `--app-foreground-muted`, `--app-border`, `--app-grid-line`, `--app-shadow-color` |
| Status | `--app-success`, `--app-success-soft`, `--app-success-border`, and the corresponding `warning` and `danger` roles |
| Typography | `--app-font-body`, `--app-font-heading`, `--app-font-mono` |
| Structure | `--app-space-*`, `--app-radius-*`, `--app-shadow-*`, `--app-duration-*` |

Use explicit `light-dark()` values in application overrides so system, light, and dark preferences share one contract. Start from the logo palette, then choose each surface, content, translucent, and support value for readable contrast. The library does not generate a palette with `color-mix()` and components do not own product colors.

The status family has shared defaults because success, warning, and danger must keep their meaning across products. Override it only when the replacement remains recognizable and accessible.

## Component playbook

### Responsive data grids (1.0.24)

`AppGrid` keeps its scrollable table by default. For record lists, set
`CompactLayout="AppGridCompactLayout.Cards"` and provide `CardTemplate` alongside
the existing `ChildContent` columns. Below `CompactBreakpoint` (default 640 CSS
pixels of the grid container), the grid shows a labeled card list. Use
`AppGridPropertyColumn` / `AppGridTemplateColumn` for compact sorting; raw
QuickGrid columns remain supported in table mode.

Sortable headers link to the current view with `sort` and `direction` in the URL.
On a page with several grids, give each additional grid its own stable prefix,
such as `QueryParameterNameOptions='@(new QueryParameterNameOptions("visits_"))'`
from `Microsoft.AspNetCore.Components.QuickGrid`. The custom `AppGridPaginator`
keeps the page index in its supplied `PaginationState`.

Cards require `Pagination` and do not support `Virtualize="true"`. They reuse
QuickGrid's current page and sort, and keep selection across resize. Supply a
stable `ItemKey` and compose `AppGridPaginator` with the same `PaginationState`.
Select-all applies to the current page. Both render trees remain mounted, but
only the active view is exposed to keyboard navigation and assistive technology;
templates must use distinct IDs and avoid side effects or fetching their own data.
Focus returns to the labeled grid container when resize hides the focused view.

The application owns card content, field labels and detail navigation. The grid
owns selection checkboxes and compact sort controls. Localize `SortLabel`,
`SortDirectionLabel`, `AscendingLabel`, `DescendingLabel`, and the existing
selection labels as needed. Column `Title` supplies each sort option's name.

Try all three recipes on `components/app-grid`: Comparison table, Record cards,
and Summary + details. For a summary card, put a normal button in `CardTemplate`
and open an existing `AppDialog`, drawer, or application route.

Run the live component and theme matrix locally:

```powershell
dotnet run --project Suttisak.Blazor.Playbook/Suttisak.Blazor.Playbook.csproj
```

The playbook has four working areas:

- **Components** renders the reusable Razor components by category and exposes the complete color contract.
- **Landing page** composes the shared Marketing components into a production-shaped sandbox for fast visual iteration.
- **Access pages** exercise login, registration, passkey/OAuth affordances, and standard/custom error routes.
- **Application shell** exercises responsive navigation, subnavigation, CRUD grids, record details, headings, breadcrumbs, and toolbar overflow.

Both pages use a project reference and share controls for AudiogramIQ, BafsWorkout, CoeKPI, ErgoTrack, MentalInsight, and HealthInsight, light/dark mode, and wide/narrow previews.

## Reader-facing experiences

Use `Components/Experience/ExperienceHeading` for result, report, education, and guidance pages. It accepts application-owned details, visual content, and watermark text. Continue to use `PageHeading` for compact CRUD and administration workflows.

For application pages, compose `PageHeading`, `PageActionToolbar`, `AppButton`, `AppCard`, `AppGridShell`, `AppGrid`, `AppGridPaginator`, `FormSection`, `FormGrid`, `FormField`, `FormActions`, `FeedbackBanner`, `AppLoading`, and `StatusPanel`. Landing pages use the Marketing components below; account flows use `IdentityLayout`.
