/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",   // Static export → siap di-deploy ke Vercel / hosting statis
  images: {
    unoptimized: true, // Karena static export tidak mendukung Next.js Image Optimization
  },
};

export default nextConfig;
