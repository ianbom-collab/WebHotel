import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  images: { unoptimized: true, formats: ["image/avif", "image/webp"] },
};

export default config;
