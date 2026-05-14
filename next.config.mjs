/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ['vm-70k4684zay1dzlpuyt26llsw.vusercontent.net'],
}

export default nextConfig
