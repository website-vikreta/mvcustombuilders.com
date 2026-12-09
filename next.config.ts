import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hides the "X-Powered-By: Next.js" response header.
  poweredByHeader: false,
  // 90 is used on photography so the optimizer doesn't soften it; 75 stays the default.
  images: { qualities: [75, 90] },
  async redirects() {
    return [
      {
        source: "/legal",
        destination: "/privacy-policy",
        permanent: true,
      },
      {
        source: "/services/exterior-historic-restoration",
        destination: "/services/exterior-renovation",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
