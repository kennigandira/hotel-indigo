import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [new URL('https://seminyak.hotelindigo.com/**')],
  },
};

export default nextConfig;
