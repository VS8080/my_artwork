import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    //reactCompiler: true,
    images: {
        remotePatterns: [
            {hostname: "upload.wikimedia.org"}
        ]
    },
  experimental: {
      turbopackFileSystemCacheForDev: true,
  }
};

export default nextConfig;
