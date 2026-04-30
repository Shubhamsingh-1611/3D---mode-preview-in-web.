/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: [
    '*.ngrok-free.dev',
    '*.ngrok-free.io',
    '*.ngrok.app',
    '*.ngrok.io',
  ],
  experimental: {
    externalDir: true,
  },
};

export default nextConfig;
