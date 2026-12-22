import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep unlisted resume PDFs out of search results.
  async headers() {
    return [
      {
        source: "/amanda-moreland-resume-:variant.pdf",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
