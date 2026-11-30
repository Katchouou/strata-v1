import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // The Molar playground demos reference sample files as /media/…; they are served from
  // public/sites/molar/media/.
  async rewrites() {
    return [{ source: "/media/:path*", destination: "/sites/molar/media/:path*" }];
  },
};

export default nextConfig;
