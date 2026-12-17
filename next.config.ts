import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  typedRoutes: true,
  // Stops the dev server from writing generated files into the repository.
  agentRules: false,
  async headers() {
    return [
      {
        // Browsers must always check for a new service worker.
        source: '/sw.js',
        headers: [{ key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' }],
      },
    ];
  },
};

export default nextConfig;
