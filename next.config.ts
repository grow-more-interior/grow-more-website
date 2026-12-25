import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/blog", destination: "/design-guides", statusCode: 301 },
      { source: "/blog/:id(1|2|3|4|5|6)", destination: "/design-guides", statusCode: 301 },
      { source: "/projects/:id(1|2|3|4|5|6|7)", destination: "/projects", statusCode: 301 },
      { source: "/news", destination: "/about", statusCode: 301 },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
    ] }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
