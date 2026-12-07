/** @type {import('next').NextConfig} */
// Static export, served by GitHub Pages. BASE_PATH is "/lodge96-site" while the
// site lives at the temporary github.io address and empty once the domain moves.
const basePath = process.env.BASE_PATH || "";

const nextConfig = {
  output: "export",
  outputFileTracingRoot: import.meta.dirname,
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_SITE_URL:
      process.env.SITE_URL || "https://www.knightsofpythias-ccl96.com",
    NEXT_PUBLIC_PREVIEW: process.env.PREVIEW || "",
  },
};

export default nextConfig;
