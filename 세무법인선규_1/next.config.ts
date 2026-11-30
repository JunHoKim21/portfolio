import type { NextConfig } from "next";

const ORIGIN = "https://xn--w52bzji9aba940l3iu.com";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        { source: "/inc/img/:path*", destination: `${ORIGIN}/inc/img/:path*` },
        { source: "/inc/font/:path*", destination: `${ORIGIN}/inc/font/:path*` },
        { source: "/inc/fonts/:path*", destination: `${ORIGIN}/inc/fonts/:path*` },
      ],
      fallback: [],
    };
  },
};

export default nextConfig;
