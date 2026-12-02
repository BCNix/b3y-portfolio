import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  // Static export: Next.js pre-renders every route into static HTML, CSS, and JS
  // files inside out/. There is no server, so nothing renders when someone visits.
  output: "export",
  trailingSlash: true, // every page = folder/index.html → one canonical URL, works on Cloudflare and S3
  images: { unoptimized: true }, // next/image needs a server to optimize; we have none
};

export default nextConfig;
