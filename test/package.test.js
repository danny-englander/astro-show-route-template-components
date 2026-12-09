import assert from "node:assert/strict";
import fs from "node:fs";
import { describe, it } from "node:test";
import showRouteTemplateComponents from "../src/index.js";

const pkg = JSON.parse(fs.readFileSync(new URL("../package.json", import.meta.url), "utf8"));

describe("package", () => {
  it("points its types at a declaration file that exists", () => {
    assert.equal(pkg.types, "./src/index.d.ts");
    assert.equal(pkg.exports["."].types, "./src/index.d.ts");
    assert.ok(fs.existsSync(new URL(`.${pkg.types.slice(1)}`, new URL("../", import.meta.url))));
  });

  it("declares every option the integration reads", () => {
    const dts = fs.readFileSync(new URL("../src/index.d.ts", import.meta.url), "utf8");
    const options = [
      "enabled", "routes", "components", "prefix", "routePrefix",
      "componentPrefix", "srcDir", "includeLoc", "pathMarkers",
    ];
    for (const name of options) assert.match(dts, new RegExp(`\\b${name}\\?:`), name);
  });
});

describe("client script", () => {
  it("is injected as valid JavaScript with the path functions in scope", () => {
    let script = "";
    const integration = showRouteTemplateComponents({ routes: false });
    integration.hooks["astro:config:setup"]({
      command: "dev",
      config: { root: new URL("file:///Users/me/site/") },
      addMiddleware() {},
      updateConfig() {},
      injectScript(stage, content) {
        assert.equal(stage, "head-inline");
        script = content;
      },
      logger: { info() {} },
    });

    assert.ok(script, "a script was injected");
    assert.doesNotThrow(() => new Function(script));
    assert.match(script, /"root":"\/Users\/me\/site\/"/);
    assert.match(script, /function toRelativePath\(/);
    assert.match(script, /function relativeToRoot\(/);
  });
});
