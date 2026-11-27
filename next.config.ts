import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Photography lives in src/assets/photos (see src/data/photos.ts).
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
  },
  // Tailwind CSS runs through PostCSS (postcss.config.mjs), as recommended in
  // the Next.js docs, so stylesheet edits hot-reload in `next dev`.
};

export default nextConfig;
