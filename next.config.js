/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "example.com",
      },
    ],
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ["framer-motion", "gsap", "swiper"],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  poweredByHeader: false,
};

module.exports = nextConfig;
