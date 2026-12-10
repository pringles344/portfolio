import type { NextConfig } from "next";
import tempoNextjsPlugin from "tempo-sdk/nextjs";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// tempo-sdk's NextConfigLike is looser than Next 16's NextConfig types; cast at the boundary.
export default tempoNextjsPlugin()(
  nextConfig as unknown as Parameters<ReturnType<typeof tempoNextjsPlugin>>[0],
);
