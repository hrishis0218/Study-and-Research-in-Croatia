import { defineConfig } from "astro/config";

// A GitHub Pages project site lives under the repository name.
// With a custom domain, set `site` to it and remove `base`.
export default defineConfig({
  site: "https://hrishis0218.github.io",
  base: "/Study-and-Research-in-Croatia",
  trailingSlash: "always",
  // Keep line breaks as spaces, or words run into the links that follow them.
  compressHTML: false,
});
