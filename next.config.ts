// next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true, // <— não falhar o build por erros de ESLint
  },
  // Se algum erro de TypeScript travar o build na Vercel, você pode liberar também:
  // typescript: {
  //   ignoreBuildErrors: true,
  // },
};

export default nextConfig;

