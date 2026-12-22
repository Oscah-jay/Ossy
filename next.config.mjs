/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // plain static files in ./out, works on Netlify and Cloudflare
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
