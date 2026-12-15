/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Nothing is collected or sent: turn off the "X-Powered-By" header too.
  poweredByHeader: false,
};

export default nextConfig;
