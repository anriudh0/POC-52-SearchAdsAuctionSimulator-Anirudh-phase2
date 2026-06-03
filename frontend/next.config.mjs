/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "standalone",
  async rewrites() {
    const backendUrl = process.env.BACKEND_URL || "http://backend:8000";
    return [
      {
        source: "/auction/:path*",
        destination: `${backendUrl}/auction/:path*`,
      },
    ];
  },
};

export default nextConfig;
