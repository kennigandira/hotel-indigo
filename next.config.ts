import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'seminyak.hotelindigo.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
