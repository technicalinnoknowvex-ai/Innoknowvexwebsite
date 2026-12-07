import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    const inlineMediaHeaders = [
      { key: "Content-Disposition", value: "inline" },
      { key: "X-Content-Type-Options", value: "nosniff" },
    ];

    return [
      { source: "/:path*.mp4", headers: inlineMediaHeaders },
      { source: "/:path*.webm", headers: inlineMediaHeaders },
      { source: "/:path*.mov", headers: inlineMediaHeaders },
      { source: "/:path*.png", headers: inlineMediaHeaders },
      { source: "/:path*.jpg", headers: inlineMediaHeaders },
      { source: "/:path*.jpeg", headers: inlineMediaHeaders },
      { source: "/:path*.webp", headers: inlineMediaHeaders },
      { source: "/:path*.svg", headers: inlineMediaHeaders },
    ];
  },
  async redirects() {
    return [
      { source: "/Home/Home", destination: "/", permanent: true },
      { source: "/Blog/Blog", destination: "/#blogs", permanent: true },
      { source: "/BlogDetails/BlogDetails", destination: "/#blogs", permanent: true },
      { source: "/Contact/Contact", destination: "/#contact", permanent: true },
      { source: "/Login/Login", destination: "/auth/student/login", permanent: true },
      { source: "/Signup/Signup", destination: "/auth/student/signup", permanent: true },
      { source: "/Programs/Programs", destination: "/programs", permanent: true },
      { source: "/ProgramDetails/ProgramDetails", destination: "/programs", permanent: true },
      { source: "/About/About", destination: "/about", permanent: true },
      { source: "/Orvexa/Orvexa", destination: "/orvexa", permanent: true },
    ];
  },
};

export default nextConfig;
