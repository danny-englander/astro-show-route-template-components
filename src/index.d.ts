import type { AstroIntegration } from "astro";

export interface ShowRouteTemplateComponentsOptions {
  /** Whether the integration is active in dev. Default `true`. */
  enabled?: boolean;
  /** Inject a route/template comment after `<html>`. Default `true`. */
  routes?: boolean;
  /** Inject component source comments via a client script. Default `true`. */
  components?: boolean;
  /** Route comment prefix. Alias of `routePrefix`. Default `"ASTRO"`. */
  prefix?: string;
  /** Route comment prefix. Default `"ASTRO"`. */
  routePrefix?: string;
  /** Component comment prefix. Default `"astro-source"`. */
  componentPrefix?: string;
  /** Folder used as the root of repo-relative route paths. Default `"src"`. */
  srcDir?: string;
  /** Append `line:col` to component comments. Default `true`. */
  includeLoc?: boolean;
  /**
   * Markers used to shorten component file paths. A path that matches none is
   * shown relative to the project root. Default `["/src/", "/node_modules/"]`.
   */
  pathMarkers?: string[];
}

/**
 * Dev-only Astro integration that injects HTML comments showing which route and
 * template own each page and which .astro component produced each node.
 */
export default function showRouteTemplateComponents(
  options?: ShowRouteTemplateComponentsOptions,
): AstroIntegration;
