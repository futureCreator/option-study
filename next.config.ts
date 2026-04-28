import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const basePath = "/proxy/option-study";

const nextConfig: NextConfig = {
  basePath,
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  allowedDevOrigins: ["*"],
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

const withMDX = createMDX({
  options: {
    remarkPlugins: [["remark-gfm", {}]],
  },
});

export default withMDX(nextConfig);
