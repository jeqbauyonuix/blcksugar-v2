import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
    imageSizes: [64, 96, 128, 160, 192, 256, 320, 384, 448, 512],
    qualities: [75, 85, 90],
  },
};

export default config;
