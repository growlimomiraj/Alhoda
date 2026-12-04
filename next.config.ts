import { readFileSync } from "node:fs";
import type { NextConfig } from "next";

// Page URLs written by scripts/mirror.mjs, e.g. ["/", "/about-us/", ...].
const routes: string[] = JSON.parse(readFileSync(new URL("./mirror-routes.json", import.meta.url), "utf8"));

// The site is a mirror of the original WordPress front end (see scripts/mirror.mjs): every page is a
// static HTML file in public/<path>/index.html, served at its original URL by the rewrites below.
const nextConfig: NextConfig = {
  // Same URL style as WordPress (/about-us/); /about-us redirects to /about-us/.
  trailingSlash: true,
  async rewrites() {
    return routes.map((route) => ({ source: route, destination: `${route}index.html` }));
  },
};

export default nextConfig;
