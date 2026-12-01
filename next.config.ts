import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
