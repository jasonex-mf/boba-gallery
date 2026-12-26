import { realpathSync } from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // FLOW branch folders link to the main checkout's node_modules, and
    // Turbopack only resolves packages inside its root. In a normal checkout
    // this is just the project folder.
    root: path.dirname(realpathSync("node_modules")),
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "usa.mollytea.com" },
      { protocol: "https", hostname: "www-test-cos-cdn.test.heytea.com" },
      { protocol: "https", hostname: "prod-us-web.s3.us-west-1.amazonaws.com" },
      { protocol: "https", hostname: "img-official-prod-cn.chagee.com" },
    ],
  },
};

export default nextConfig;
