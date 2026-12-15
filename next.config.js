/**
 * The site is exported as plain static files (no server needed), which is
 * what GitHub Pages hosts.
 *
 * GitHub Pages serves a project site from a sub-path, for example
 * https://<user>.github.io/Supplement-app/. The deploy workflow sets
 * PAGES_BASE_PATH to that sub-path; locally it is empty, so `npm run dev`
 * still runs at http://localhost:3000/.
 */
const basePath = process.env.PAGES_BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
