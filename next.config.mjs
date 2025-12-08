/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    ORDERS_API_URL: process.env.ORDERS_API_URL ?? 'https://orders.internal.cargocloud.dev',
    RATES_API_URL: process.env.RATES_API_URL ?? 'https://rates.internal.cargocloud.dev',
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
        ],
      },
    ];
  },
};

export default nextConfig;
