import type { NextConfig } from 'next';
import { withI18n } from '@packages/i18n/plugin';

const nextConfig: NextConfig = {
  // Workspace packages ship TypeScript source (just-in-time packages): Next compiles them. withI18n adds @packages/i18n.
  transpilePackages: ['@workspace/ui', '@packages/contracts']
};

export default withI18n(nextConfig, { config: './src/shared/i18n/i18n.config.ts' });
