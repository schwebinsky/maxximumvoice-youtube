import type { NextConfig } from "next";

const staticExport = process.env.STATIC_EXPORT === "true";

const nextConfig: NextConfig = {
  ...(staticExport ? { output: "export", trailingSlash: true } : {}),
  images: { unoptimized: staticExport },
  ...(staticExport ? { typescript: { ignoreBuildErrors: true } } : {}),
};

export default nextConfig;
