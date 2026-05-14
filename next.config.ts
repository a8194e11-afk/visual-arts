import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/visual-arts",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
