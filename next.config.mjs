import path from "path";
import { fileURLToPath } from "url";

const root = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Next always bundles this file. browserslist does not strip it,
      // and these runtimes already exist in the browsers we target.
      config.resolve.alias[
        path.join(
          root,
          "node_modules/next/dist/build/polyfills/polyfill-module.js",
        )
      ] = false;
    }
    return config;
  },
};

export default nextConfig;