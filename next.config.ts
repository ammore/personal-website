import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for AWS S3 + CloudFront hosting.
  // X-Robots-Tag: noindex, nofollow on /amanda-moreland-resume-*.pdf
  // is enforced by CloudFront's response headers policy (see code/infra).
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
