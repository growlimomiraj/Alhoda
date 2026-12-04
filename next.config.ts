import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Keep the same URL style as the original WordPress site (e.g. /about-us/).
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      // The "Nazra vs. Tajweed" post had a leftover WordPress slug.
      { source: "/quran-learning-guides/the-blood-sample-3/", destination: "/quran-learning-guides/nazra-vs-tajweed/", permanent: true },
      // WordPress category/feed URLs that may be indexed by search engines.
      { source: "/category/:path*", destination: "/blog/", permanent: true },
      { source: "/feed/", destination: "/blog/", permanent: false },
    ];
  },
};

export default nextConfig;
