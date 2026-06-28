import type { NextConfig } from "next";

const repoName = "thought-explorer";
const useGiteeBasePath = process.env.DEPLOY_TARGET === "gitee";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  ...(useGiteeBasePath
    ? {
        basePath: `/${repoName}`,
        assetPrefix: `/${repoName}/`,
      }
    : {}),
};

export default nextConfig;
