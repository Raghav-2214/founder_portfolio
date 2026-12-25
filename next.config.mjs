/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', destination: '/site/index.html' },
        ...['css', 'fonts', 'js', 'media'].map((folder) => ({
          source: `/${folder}/:path*`,
          destination: `/site/${folder}/:path*`,
        })),
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};
export default nextConfig;
