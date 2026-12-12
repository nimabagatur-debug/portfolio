/**
 * Simulators: each one is its own Vercel project, shown on this site at
 * www.nyambaatar.net/simulators/<slug>/. To add one, add a line here
 * (and a card in content/site.ts → simulators).
 */
const simulators = {
  wdm: "https://wdm-simulator.vercel.app",
  ptn: "https://ptn-simulator.vercel.app",
  ip: "https://ip-network.vercel.app",
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Pages end with "/" (e.g. /simulators/wdm/) so each simulator's own
  // relative file links (style.css, app.js) resolve inside its folder.
  trailingSlash: true,
  async rewrites() {
    return Object.entries(simulators).flatMap(([slug, origin]) => [
      { source: `/simulators/${slug}/`, destination: `${origin}/` },
      { source: `/simulators/${slug}/:path*`, destination: `${origin}/:path*` },
    ]);
  },
};

export default nextConfig;
