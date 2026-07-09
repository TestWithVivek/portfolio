/**
 * GitHub Pages serves this repo as a project site under /portfolio/, while
 * Cloudflare Pages serves it from the domain root. NEXT_PUBLIC_GITHUB_PAGES
 * is only set by the GitHub Actions workflow, so other build targets are
 * unaffected.
 */
export const basePath = process.env.NEXT_PUBLIC_GITHUB_PAGES === "true" ? "/portfolio" : "";

export function withBasePath(path: string) {
  return `${basePath}${path}`;
}
