/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // Для репозитория second_lend раскомментируй:
  basePath: "/second_lend",
  assetPrefix: "/second_lend/",
};

module.exports = nextConfig;
