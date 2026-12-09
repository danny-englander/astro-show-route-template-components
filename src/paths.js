/**
 * Normalize an entrypoint to a stable repo-relative path beginning at srcDir.
 * @param {string} entrypoint
 * @param {string} srcDir
 * @returns {string}
 */
export function toRepoPath(entrypoint, srcDir) {
  const normalized = String(entrypoint).split("\\").join("/");
  const marker = `/${srcDir}/`;
  const at = normalized.lastIndexOf(marker);
  if (at !== -1) return normalized.slice(at + 1);
  const idx = normalized.indexOf(`${srcDir}/`);
  return idx !== -1 ? normalized.slice(idx) : normalized;
}

/**
 * Shorten an absolute file path using known repo markers. A path that matches
 * no marker is shown relative to the project root, when one is given: a
 * package linked into node_modules (a workspace, npm link, a file: dependency)
 * resolves to its real folder, which may hold no marker at all.
 *
 * Also runs in the browser: index.js injects this function's source into the
 * client script, so it may only call relativeToRoot.
 *
 * @param {string} file
 * @param {string[]} pathMarkers
 * @param {string} [root] Absolute path of the project root.
 * @returns {string}
 */
export function toRelativePath(file, pathMarkers, root = "") {
  for (const marker of pathMarkers) {
    const index = file.indexOf(marker);
    if (index >= 0) return file.slice(index + 1);
  }
  return relativeToRoot(file, root);
}

/**
 * Express an absolute path relative to root, e.g. "../kit/Hero.astro".
 * Returns the path unchanged when root is empty, the path is not absolute,
 * or the two share nothing but the filesystem root.
 *
 * Also runs in the browser (see toRelativePath): it must stay self-contained.
 *
 * @param {string} file
 * @param {string} root
 * @returns {string}
 */
export function relativeToRoot(file, root) {
  if (!root) return file;
  const path = String(file).split("\\").join("/");
  const base = String(root).split("\\").join("/").replace(/\/+$/, "");
  if (!path.startsWith("/") && !/^[A-Za-z]:\//.test(path)) return file;

  const pathParts = path.split("/");
  const baseParts = base.split("/");
  const same = (a, b) => (/^[A-Za-z]:$/.test(a) ? a.toLowerCase() === b.toLowerCase() : a === b);

  let shared = 0;
  while (
    shared < pathParts.length - 1 &&
    shared < baseParts.length &&
    same(pathParts[shared], baseParts[shared])
  ) {
    shared++;
  }
  // Only the filesystem root ("" before the first "/") or nothing in common.
  if (shared === 0 || (shared === 1 && pathParts[0] === "")) return file;

  const up = baseParts.slice(shared).map(() => "..");
  return [...up, ...pathParts.slice(shared)].join("/");
}
