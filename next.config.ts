import type { NextConfig } from "next";

// GitHub Pages serves project repos under /<repo-name>/, so this build target
// needs an explicit basePath. Cloudflare Pages serves from the domain root
// and never sets NEXT_PUBLIC_GITHUB_PAGES, so it is unaffected.
const isGithubPages = process.env.NEXT_PUBLIC_GITHUB_PAGES === "true";
const basePath = isGithubPages ? "/portfolio" : "";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true
  },
  poweredByHeader: false,
  trailingSlash: true,
  basePath,
  assetPrefix: basePath
};

export default nextConfig;
