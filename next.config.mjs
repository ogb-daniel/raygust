import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: [
      "@heroui/react",
      "@gravity-ui/icons",
      "fumadocs-ui",
      "fumadocs-core",
    ],
    turbopackMemoryLimit: 512 * 1024 * 1024, // 512 MB cap for Turbopack cache
  },
};

export default withMDX(config);
