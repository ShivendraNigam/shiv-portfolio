import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      // Supabase Storage (project images you upload later)
      { protocol: "https", hostname: "*.supabase.co" },
    ],
  },
};

export default nextConfig;
