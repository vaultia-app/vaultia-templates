import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // @workspace/ui ships TypeScript source (a just-in-time package): Next compiles it.
  transpilePackages: ['@workspace/ui']
};

export default nextConfig;
