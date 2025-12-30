/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['images.unsplash.com', 'flagcdn.com'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  // Enable SWC minification for faster builds
  swcMinify: true,
  // Optimize production builds
  reactStrictMode: true,
  // Compress responses
  compress: true,
  // Optimize fonts
  optimizeFonts: true,
  // Enable experimental features for better performance
  experimental: {
    optimizeCss: true,
  },
  // Production optimizations
  poweredByHeader: false,
};

export default nextConfig;

