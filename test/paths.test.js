import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { relativeToRoot, toRelativePath, toRepoPath } from "../src/paths.js";

describe("toRepoPath", () => {
  it("returns a path from srcDir onward using the last /srcDir/ marker", () => {
    assert.equal(
      toRepoPath("/Users/me/project/src/pages/blog/[slug].astro", "src"),
      "src/pages/blog/[slug].astro",
    );
  });

  it("normalizes Windows-style separators", () => {
    assert.equal(
      toRepoPath("C:\\Users\\me\\project\\src\\pages\\index.astro", "src"),
      "src/pages/index.astro",
    );
  });

  it("falls back to srcDir/ when no /srcDir/ marker exists", () => {
    assert.equal(
      toRepoPath("project/src/pages/index.astro", "src"),
      "src/pages/index.astro",
    );
  });

  it("returns the normalized path when srcDir is not found", () => {
    assert.equal(
      toRepoPath("/absolute/pages/index.astro", "src"),
      "/absolute/pages/index.astro",
    );
  });

  it("supports a custom srcDir", () => {
    assert.equal(
      toRepoPath("/app/packages/web/app/routes/home.astro", "app"),
      "app/routes/home.astro",
    );
  });
});

describe("toRelativePath", () => {
  it("shortens a path using the first matching marker", () => {
    assert.equal(
      toRelativePath(
        "/Users/me/project/src/components/Footer.astro",
        ["/src/", "/node_modules/"],
      ),
      "src/components/Footer.astro",
    );
  });

  it("uses later markers when earlier ones do not match", () => {
    assert.equal(
      toRelativePath(
        "/Users/me/project/node_modules/astro/dist/runtime.js",
        ["/src/", "/node_modules/"],
      ),
      "node_modules/astro/dist/runtime.js",
    );
  });

  it("returns the original path when no marker matches", () => {
    assert.equal(
      toRelativePath("Footer.astro", ["/src/", "/node_modules/"]),
      "Footer.astro",
    );
  });

  it("falls back to a path relative to the root when no marker matches", () => {
    assert.equal(
      toRelativePath(
        "/Users/me/projects/kit/astro/Hero.astro",
        ["/src/", "/node_modules/"],
        "/Users/me/projects/site",
      ),
      "../kit/astro/Hero.astro",
    );
  });

  it("prefers a marker over the root", () => {
    assert.equal(
      toRelativePath(
        "/Users/me/projects/site/src/components/Footer.astro",
        ["/src/", "/node_modules/"],
        "/Users/me/projects/site",
      ),
      "src/components/Footer.astro",
    );
  });
});

describe("relativeToRoot", () => {
  it("returns a path inside the root without ../", () => {
    assert.equal(
      relativeToRoot("/app/site/lib/Card.astro", "/app/site/"),
      "lib/Card.astro",
    );
  });

  it("climbs out of the root for a sibling folder", () => {
    assert.equal(
      relativeToRoot("/repo/packages/ui/Button.astro", "/repo/apps/web"),
      "../../packages/ui/Button.astro",
    );
  });

  it("leaves a path that shares only the filesystem root", () => {
    assert.equal(
      relativeToRoot("/opt/lib/Card.astro", "/Users/me/site"),
      "/opt/lib/Card.astro",
    );
  });

  it("handles Windows paths and drive letter case", () => {
    assert.equal(
      relativeToRoot("C:/repo/kit/Hero.astro", "c:\\repo\\site"),
      "../kit/Hero.astro",
    );
  });

  it("leaves the path when the drives differ", () => {
    assert.equal(
      relativeToRoot("D:/kit/Hero.astro", "C:\\repo\\site"),
      "D:/kit/Hero.astro",
    );
  });

  it("leaves relative paths and an empty root alone", () => {
    assert.equal(relativeToRoot("Footer.astro", "/app"), "Footer.astro");
    assert.equal(relativeToRoot("/app/Footer.astro", ""), "/app/Footer.astro");
  });
});
