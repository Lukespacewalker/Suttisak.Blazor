<div align="center">

# Suttisak.Blazor

**A source-available Blazor design system, executable component workbench, and reusable identity toolkit for .NET 11.**

[![CI](https://github.com/Lukespacewalker/Suttisak.Blazor/actions/workflows/ci.yaml/badge.svg?branch=master)](https://github.com/Lukespacewalker/Suttisak.Blazor/actions/workflows/ci.yaml)
[![Secret scan](https://github.com/Lukespacewalker/Suttisak.Blazor/actions/workflows/secret-scan.yaml/badge.svg?branch=master)](https://github.com/Lukespacewalker/Suttisak.Blazor/actions/workflows/secret-scan.yaml)
[![Latest release](https://img.shields.io/github/v/release/Lukespacewalker/Suttisak.Blazor?display_name=tag&sort=semver)](https://github.com/Lukespacewalker/Suttisak.Blazor/releases)
[![.NET 11](https://img.shields.io/badge/.NET-11.0-512BD4)](https://dotnet.microsoft.com/)
[![Dependabot](https://img.shields.io/badge/Dependabot-enabled-025E8C?logo=dependabot)](.github/dependabot.yml)
[![Source available](https://img.shields.io/badge/license-source--available-F59E0B)](#copyright-and-use)

[Run the Playbook](#quick-start) · [Explore components](#component-playbook) · [Inspect tokens](#design-token-contract) · [Contribute](CONTRIBUTING.md) · [Security](SECURITY.md)

</div>

> [!IMPORTANT]
> **Source availability:** This repository is publicly visible for transparency, evaluation, collaboration, and development. It is **not currently offered under an open-source license**. Copyright is retained by the repository owner; see [Copyright and use](#copyright-and-use).

## What is in the repository

| Area | Purpose |
|---|---|
| `Suttisak.Blazor.UserInterface` | Shared application components, form primitives, data display, overlays, navigation, layouts, marketing, and reader-facing experiences |
| `Suttisak.Blazor.Icons` | Dependency-free SVG icon components used by the design system |
| `Suttisak.Blazor.Identity.Core` | Shared identity UI primitives and navigation contracts |
| `Suttisak.Blazor.Identity` | Reusable ASP.NET Core Identity pages, regions, and route adapters |
| `*.Generator` | Roslyn source generators that remove repetitive host wiring |
| `Suttisak.Blazor.Playbook` | Human-readable design-system documentation and executable component specimens |
| `Suttisak.Blazor.UserInterface.Tests` | Fast bUnit contract tests |
| `Suttisak.Blazor.Playbook.E2ETests` | Chromium, interaction, responsive, and axe accessibility regression coverage |

The Playbook maintains a metadata-driven public component catalog with stable detail routes, interactive workbenches, and composition patterns. The [generated manifest](Suttisak.Blazor.Playbook/wwwroot/component-manifest.json) records the current inventory. Components that need an application context have explicit **Pattern** or **Reference** coverage.

### Design principles

- **Semantic tokens, not product colors.** Shared CSS consumes roles such as `--app-surface`, `--app-foreground`, and `--app-danger`.
- **Composition over product ownership.** Applications retain copy, localization, routes, authorization rules, domain behavior, and assets.
- **Executable documentation.** Interactive components are exercised through real Razor specimens, responsive frames, and browser tests.
- **Accessibility is part of the API.** Keyboard behavior, focus, semantics, reduced motion, containment, and axe checks are treated as public contracts.
- **AI-readable by design.** Component and token manifests give agents a deterministic map before they generate new UI.

## Quick start

### Run the Playbook

Prerequisites:

- .NET SDK 11
- Node.js 24 only when running the browser test suite

```bash
git clone https://github.com/Lukespacewalker/Suttisak.Blazor.git
cd Suttisak.Blazor

dotnet restore Suttisak.Blazor.slnx
dotnet run --project Suttisak.Blazor.Playbook/Suttisak.Blazor.Playbook.csproj
```

The Playbook exposes:

- `/components` for the complete coverage-aware Component Browser
- `/components/{slug}` for deep-linkable component documentation and executable workbenches
- `/patterns` for searchable, first-class composition patterns
- `/patterns/{slug}` for ingredients, assembly steps, ownership boundaries, recipes, checks, and live evidence
- `/catalog` as a compatibility redirect to the compact `/components?view=compact` view
- `/tokens` and `/foundations` for the manifest-driven design-token explorer
- `/guidelines` for accessibility, theming, responsive behavior, and maturity rules
- `/component-manifest.json` for agents and tooling

The **Appearance** selector offers **Standard**, **Quiet Luxury**, **Essential**,
and **Nexora**. Nexora is the fallback when a host or saved browser preference
does not select another appearance. Quiet Luxury provides warm ivory or charcoal
surfaces, restrained application-colored accents, and subtle elevation. Heading
typography follows `--app-font-heading`. Quiet Luxury supplies a serif heading
stack with a Sarabun Thai fallback; hosts can override the appearance font contract.
Try `/application-shell?appearance=quiet-luxury` or `/?appearance=quiet-luxury`.
Appearance is independent of the six application identities, supports light,
dark, and system mode, and follows constrained component previews. The earlier
Playbook-only study is superseded by the shared appearance contract. Applications
can offer `AppearanceSelector` on a settings or preview surface; shared headers
provide language and color-scheme controls. See [consumer appearance setup](Suttisak.Blazor.UserInterface/README.md#appearance).
The earlier uniform bronze palette is superseded by explicit light/dark palettes
for each application in `Suttisak.Blazor.Playbook/wwwroot/quiet-luxury.css`.
Appearance controls neutral surfaces, typography, radius, and elevation; the
application controls brand emphasis. Quiet Luxury uses muted teal, plum, blue,
violet, rose, or blue-teal accents while preserving each application's logo.

Playbook documentation uses a quieter editorial hierarchy and open, ruled
sections around the specimens. Its canvas and tools are presentation for inspecting
the library; Quiet Luxury component appearance comes from the shared UI styles.
Application patterns demonstrate host-owned composition, styling, and interaction
with local sample data, without depending on a consuming application's business
logic or application layer. On narrow screens, the Playbook toolbar scrolls with
the document so it does not cover the UI under inspection.

**Essential** uses neutral white/slate surfaces, the existing Latin/Thai sans-serif
fonts, clear input borders, small corner radii, and flat panels for everyday form
and table work. It retains each application's primary color and semantic feedback
colors. Try `/application-shell/records?appearance=essential` or
`/components/app-calendar-picker?appearance=essential`. Shared neutral overrides
live in `Suttisak.Blazor.UserInterface/wwwroot/css/appearance.css`; the Playbook
styles retain gallery-specific presentation. The same light/dark/system and
isolated-preview controls apply to all four appearances.

### Consume a package

UserInterface 2.0 and Identity, Identity.Core, and Icons 1.0 require a host targeting `net11.0` or later. Upgrade the host and its ASP.NET Core packages together. ASP.NET Core 11 applies the configured account-confirmation and lockout policies to passkey sign-in as well as password sign-in.

Configure the GitHub Packages NuGet feed for your account, then reference the packages your host uses.

```xml
<ItemGroup>
  <PackageReference Include="Suttisak.Blazor.UserInterface" Version="2.0.0" />
  <PackageReference Include="Suttisak.Blazor.Identity" Version="1.0.0" />
</ItemGroup>
```

Feed:

```text
https://nuget.pkg.github.com/LukeSpacewalker/index.json
```

Load the packaged CSS contract once in the host. Replace `MyApplication` with
the host assembly name and keep appearance CSS after application and isolated styles:

```html
<link href="_content/Suttisak.Blazor.UserInterface/css/main.css" rel="stylesheet" />
<link href="app.css" rel="stylesheet" />
<link href="MyApplication.styles.css" rel="stylesheet" />
<link href="_content/Suttisak.Blazor.UserInterface/css/appearance.css" rel="stylesheet" />
```

### Compose shared UI

```razor
@using Suttisak.Blazor.UserInterface.Components.Common

<FormSection Title="Contact details"
             Description="Update how the team can reach this person.">
    <FormGrid Columns="2">
        <FormField>
            <AppTextBox Label="Display name" @bind-Value="model.Name" />
        </FormField>
        <FormField>
            <AppSelect TValue="string"
                       Label="Department"
                       Options="DepartmentOptions"
                       @bind-Value="model.Department" />
        </FormField>
    </FormGrid>

    <FormActions>
        <AppButton Variant="AppButtonVariant.Primary" OnClick="SaveAsync">
            Save changes
        </AppButton>
    </FormActions>
</FormSection>
```

## Architecture

```mermaid
flowchart TD
    App[Blazor host application] --> UI[Suttisak.Blazor.UserInterface]
    App --> Identity[Suttisak.Blazor.Identity]
    UI --> Icons[Suttisak.Blazor.Icons]
    UI --> UIGenerator[UserInterface Generator]
    Identity --> IdentityCore[Suttisak.Blazor.Identity.Core]
    Identity --> IdentityGenerator[Identity Generator]
    IdentityCore --> UI
    Playbook[Suttisak.Blazor.Playbook] --> UI
    BrowserTests[Playwright + axe] --> Playbook
```

Applications retain ownership of product copy, routing decisions, branding, and domain behavior. The shared libraries own reusable presentation contracts, accessibility behavior, and integration seams.

## Component Playbook

The Playbook has two first-class discovery surfaces driven by typed catalogs:
the Component Browser explains reusable contracts, while the Pattern Library
teaches how those contracts compose. Read the generated manifest for the current
component and pattern inventory; `PlaybookSpecimenRegistry` reports interactive
mappings and distinct executable workbenches.

These terms are deliberately separate:

| Concept | Meaning |
|---|---|
| **Component** | A reusable public Razor contract with a stable `/components/{slug}` detail route, API/source guidance, maturity, and pattern relationships |
| **Focused Story / Specimen** | An executable state or interaction that demonstrates one component in a controlled context. A registry mapping links a component to a specimen; several mappings may deliberately reuse one broader workbench, so mapping count and distinct-workbench count are reported separately |
| **Pattern** | A first-class composition recipe under `/patterns/{slug}` that names its component ingredients, assembly steps, library/application ownership boundary, minimal Razor, quality checks, executable route, and regression evidence |

Component coverage remains explicit metadata:

| Coverage | Meaning |
|---|---|
| **Interactive** | A registered executable specimen with responsive widths, runtime API metadata, state controls, and browser accessibility checks |
| **Pattern** | The component needs surrounding routing, authentication, layout, or application content to be exercised truthfully; its detail page points to the relevant production-shaped route and pattern relationships |
| **Reference** | Searchable metadata, rationale, maturity, API/source guidance, and related contracts without pretending a placeholder is a real demo |

Registering a new component begins in `PlaybookComponentCatalog`; adding a live story is a separate registration in `PlaybookSpecimenRegistry`; composition recipes belong in `PlaybookPatternCatalog`.

The checked-in machine catalog is derived from those typed sources. Regenerate it from the repository root after changing either catalog:

```bash
dotnet run --project scripts/PlaybookManifestGenerator/PlaybookManifestGenerator.csproj
```

The generator writes `Suttisak.Blazor.Playbook/wwwroot/component-manifest.json`. `PlaybookCatalogContractTests` then verifies that exported concrete public components, typed component metadata, pattern metadata, component backlinks, live routes, and the derived manifest remain synchronized. The published machine-readable route is:

```text
/component-manifest.json
```

## Design token contract

The public CSS contract and the packaged JSON manifest describe the same token names and default values:

```text
_content/Suttisak.Blazor.UserInterface/css/main.css
_content/Suttisak.Blazor.UserInterface/design-tokens.json
```

The manifest groups public tokens into identity, surfaces, content, feedback,
font families, type scale, spacing, shape and elevation, motion, and layout.
The `/tokens` page is generated from that manifest, and unit tests verify that
every token name and default stays synchronized with the public CSS declarations.

Applications override semantic roles, preferably with explicit light and dark values:

```css
:root {
  --app-brand: light-dark(#475569, #cbd5e1);
  --app-accent: light-dark(#c2410c, #fb923c);
  --app-background: light-dark(#f8f8f5, #151719);
  --app-surface: light-dark(#ffffff, #1d2023);
  --app-foreground: light-dark(#20252b, #f3f4f6);
}
```

Shared component CSS must consume semantic roles. It must not introduce product-specific colors, private aliases, or local magic-number tokens.

## Identity route adapters

Add `Suttisak.Blazor.Identity.Generator` as an analyzer to the host and request generated non-generic route components once:

```csharp
[assembly: GenerateIdentityRouteAdapters(
    typeof(ApplicationUser),
    Namespace = "MyApp.Identity")]
```

The generator supplies reusable account and manage routes. The host keeps ownership of `/Account/Register`, so it can use its own input model and derive from `RegistrationPage<TUser, TInput>` when needed.

Wrap the application router with `IdentityUiProvider` to add application-owned branding without coupling the package to product assets:

```razor
<IdentityUiProvider>
    <Brand>Your product mark</Brand>
    <LoginShowcase>Your sign-in showcase</LoginShowcase>
    <AccountHelp>Your support link</AccountHelp>
    <IdentityFooter>Your legal footer</IdentityFooter>
    <ChildContent>
        <Routes />
    </ChildContent>
</IdentityUiProvider>
```

## Quality gates

| Gate | Scope |
|---|---|
| Solution build | Runtime libraries and hosts on .NET 11, source generators on .NET Standard 2.0 |
| bUnit | Fast shared-component and token-contract behavior |
| Playwright | Compiled WebAssembly application in Chromium |
| axe | Serious and critical WCAG regressions |
| Gitleaks | Full reachable Git history |
| NuGet pack | Package production validated before release |
| Dependabot | NuGet, npm, and GitHub Actions updates |

Run the fast component suite:

```bash
dotnet test Suttisak.Blazor.UserInterface.Tests/Suttisak.Blazor.UserInterface.Tests.csproj
```

Run the browser suite:

```bash
cd Suttisak.Blazor.Playbook.E2ETests
npm ci
npm run install:browsers
npm test
```

## Release process

- Pull requests run read-only build, unit, browser, accessibility, and full-history secret checks.
- Pushes to `master` run CI and validate that all distributable packages can be packed.
- Release Drafter maintains the next GitHub Release notes from merged pull requests.
- Publishing a GitHub Release triggers a fresh verification run, publishes new package versions to GitHub Packages, and attaches `.nupkg` and `.snupkg` files to the release.
- The intended `master` protection policy is versioned in [`.github/branch-protection.json`](.github/branch-protection.json).

## Documentation

- [User interface overview](Suttisak.Blazor.UserInterface/README.md)
- [Agent guidance](Suttisak.Blazor.UserInterface/AGENTS.md)
- [Common components](Suttisak.Blazor.UserInterface/Components/Common/README.md)
- [Marketing components](Suttisak.Blazor.UserInterface/Components/Marketing/README.md)
- [Reader/result experience components](Suttisak.Blazor.UserInterface/Components/Experience/README.md)
- [Contribution guide](CONTRIBUTING.md)
- [Security policy](SECURITY.md)
- [Branch protection policy](.github/BRANCH_PROTECTION.md)

## Contributing and security

Read [`CONTRIBUTING.md`](CONTRIBUTING.md) before opening a pull request. Security-sensitive reports must follow [`SECURITY.md`](SECURITY.md) and must never be posted in a public issue or pull request.

## Copyright and use

Copyright © Suttisak Denduangchai. All rights reserved.

No open-source license is currently granted for this repository. Public access to the source code does not grant permission to copy, modify, distribute, sublicense, sell, or otherwise reuse the software outside permissions that arise directly from GitHub's Terms of Service or separate written authorization from the copyright holder.

If an open-source license is adopted in the future, it will be published explicitly in this repository and will apply according to its own terms.
