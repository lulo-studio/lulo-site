import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exporterar sidan som statiska filer till mappen "out" (för Cloudflare Pages)
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
