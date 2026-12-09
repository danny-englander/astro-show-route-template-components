# Astro Show Route, Template, and Components

[![CI](https://github.com/danny-englander/astro-show-route-template-components/actions/workflows/ci.yml/badge.svg)](https://github.com/danny-englander/astro-show-route-template-components/actions/workflows/ci.yml)
[![Publish](https://github.com/danny-englander/astro-show-route-template-components/actions/workflows/publish.yml/badge.svg)](https://github.com/danny-englander/astro-show-route-template-components/actions/workflows/publish.yml)

I was inspired to create this project as I have a Drupal background and I really like Twig template debug output. This project pays homage to that and I find this really useful.

This is a dev-only Astro integration that injects HTML comments showing which route, template, and astro components are being used on any given page.

## NPM Package
[https://www.npmjs.com/package/astro-show-route-template-components](https://www.npmjs.com/package/astro-show-route-template-components)


![DevTools showing astro-source comments](screenshot.png)

## Why

Two complementary debugging layers:

1. **Route & templates** — one comment per page after `<html>`, visible in View Source:
   ```html
   <!-- ASTRO | Route: /blog/foo | Template: src/pages/blog/[slug].astro -->
   ```

2. **Components** — a comment above each rendered node, visible in the Elements panel:
   ```html
   <!-- astro-source: src/components/Footer.astro 12:4 -->
   <footer>...</footer>
   ```

Component comments persist after the Audit dev toolbar strips `data-astro-source-*` attributes. DOM nodes stay uncluttered.

## Requirements

- Astro 4+
- Dev toolbar enabled for component comments (source attributes are only emitted when the dev toolbar is active)

## Install

```bash
npm install -D astro-show-route-template-components
```

## Usage

```js
// astro.config.mjs
import { defineConfig } from "astro/config";
import showRouteTemplateComponents from "astro-show-route-template-components";

export default defineConfig({
  integrations: [showRouteTemplateComponents()],
});
```

Both route and component comments are enabled by default. No layout changes required.

The package ships its own type declarations, so a config with `// @ts-check` passes `astro check`.

## Options

```js
showRouteTemplateComponents({
  enabled: true,
  routes: true,
  components: true,
  routePrefix: "ASTRO",
  componentPrefix: "astro-source",
  srcDir: "src",
  includeLoc: true,
  pathMarkers: ["/src/", "/node_modules/"],
});
```

| Option | Default | Description |
|--------|---------|-------------|
| `enabled` | `true` | Turn off without removing the integration |
| `routes` | `true` | Inject route/template comment after `<html>` |
| `components` | `true` | Inject per-component source comments |
| `routePrefix` | `"ASTRO"` | Prefix in route comments. `prefix` is an alias. |
| `componentPrefix` | `"astro-source"` | Prefix in component comments |
| `srcDir` | `"src"` | Root folder for repo-relative route paths |
| `includeLoc` | `true` | Append `line:col` to component comments |
| `pathMarkers` | `["/src/", "/node_modules/"]` | Markers used to shorten component file paths. A path that matches none is shown relative to the project root, so a package linked from a workspace or with `npm link` reads `../packages/ui/Button.astro` rather than its full path on disk |

Disable one layer if you only need the other:

```js
showRouteTemplateComponents({ components: false }); // route comments only
showRouteTemplateComponents({ routes: false });     // component comments only
```

## Local development

```json
{
  "devDependencies": {
    "astro-show-route-template-components": "file:./astro-show-route-template-components"
  }
}
```

## Releasing

1. Bump `version` in `package.json` and commit it as `Release vX.Y.Z`.
2. Tag it `vX.Y.Z` and push the commit and the tag.
3. Publish a GitHub release for the tag. The Publish workflow runs the tests, checks the tag matches `package.json`, and stages the version on npm with provenance through npm trusted publishing: no npm token is needed.
4. Approve the staged version with 2FA to make it public:

   ```bash
   npm stage list astro-show-route-template-components
   npm stage approve <stage-id>
   ```

   or use Approve on the package's page on npmjs.com.

To stage a release that already exists, or retry a failed run, run the Publish workflow by hand from the Actions tab on the release's tag.

## License

MIT
