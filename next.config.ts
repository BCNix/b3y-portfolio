import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  output: "export", // build plain HTML files into ./out
  trailingSlash: true, // every page = folder/index.html → one canonical URL, works on Cloudflare and S3
  images: { unoptimized: true }, // next/image needs a server to optimize; we have none
};

export default nextConfig;
