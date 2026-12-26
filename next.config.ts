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
      { protocol: "https", hostname: "www-cos-cdn.heytea.com" },
      { protocol: "https", hostname: "prod-us-web.s3.us-west-1.amazonaws.com" },
      { protocol: "https", hostname: "www.kungfutea.com" },
      // Happy Lemon's photos, on its website builder's servers.
      { protocol: "https", hostname: "32221013.s21i.faiusr.com" },
      // Storyblok hosts files for many sites, so allow only Gong cha's folder.
      {
        protocol: "https",
        hostname: "a.storyblok.com",
        pathname: "/f/287879189776283/**",
      },
    ],
  },
};

export default nextConfig;
