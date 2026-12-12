/**
 * Toolkit: projects that run inside this site at
 * www.nyambaatar.net/toolkit/<slug>/. Each one stays its own Vercel project.
 * To add one: add a line here, and set `toolkit` on its card in content/site.ts.
 */
const toolkit = {
  wdm: "https://wdm-simulator.vercel.app",
  ptn: "https://ptn-simulator.vercel.app",
  ip: "https://ip-network.vercel.app",
  "alarm-handbook": "https://trx-alarm-handbook.vercel.app",
  handwriting: "https://hand-writing-pi.vercel.app",
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Pages end with "/" (e.g. /toolkit/wdm/) so each project's own relative
  // file links (style.css, app.js) resolve inside its folder.
  trailingSlash: true,
  async redirects() {
    return [
      // old addresses keep working
      { source: "/simulators/", destination: "/toolkit/", permanent: true },
      { source: "/simulators/:slug/", destination: "/toolkit/:slug/", permanent: true },
      { source: "/simulators/:slug/:path*", destination: "/toolkit/:slug/:path*", permanent: true },
    ];
  },
  async rewrites() {
    return Object.entries(toolkit).flatMap(([slug, origin]) => [
      { source: `/toolkit/${slug}/`, destination: `${origin}/` },
      { source: `/toolkit/${slug}/:path*`, destination: `${origin}/:path*` },
    ]);
  },
};

export default nextConfig;
