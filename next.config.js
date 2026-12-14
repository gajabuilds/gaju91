/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { unoptimized: true },
  // Writing and Build were removed: FocusStation posts and build logs go to the
  // FocusStation page, everything else to Work.
  async redirects() {
    return [
      { source: "/blog/building-focusstation-with-ai", destination: "/open-source/focusstation", permanent: true },
      { source: "/blog/building-reliable-macos-menu-bar-app", destination: "/open-source/focusstation", permanent: true },
      { source: "/blog", destination: "/projects", permanent: true },
      { source: "/blog/:slug*", destination: "/projects", permanent: true },
      { source: "/build/practiloop-vision", destination: "/projects", permanent: true },
      { source: "/build", destination: "/open-source/focusstation", permanent: true },
      { source: "/build/:slug*", destination: "/open-source/focusstation", permanent: true },
      // Tools was renamed to Open Source.
      { source: "/tools", destination: "/open-source", permanent: true },
      { source: "/tools/:path*", destination: "/open-source/:path*", permanent: true },
    ];
  },
};

module.exports = nextConfig;
