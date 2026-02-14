import type { NextConfig } from "next";

// https://ecommerce.routemisr.com/Route-Academy-products/1680403397402-cover.jpeg

const nextConfig: NextConfig = {
   images: {
    remotePatterns: [new URL('https://ecommerce.routemisr.com/**/**')],
  },
  
};

export default nextConfig;
