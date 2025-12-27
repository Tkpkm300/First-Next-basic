/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  reactStrictMode: true,

  // ทำ Static Export (แทนคำสั่ง next export)
  output: "export",

  // แนะนำสำหรับ static hosting (ทำให้ url ลงท้ายด้วย / และได้ไฟล์ .../index.html)
  trailingSlash: true,

  images: {
    // Static export ไม่มี Image Optimization API → ปิด optimization
    unoptimized: true,

    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.dummyjson.com",
      },
    ],
  },
};

export default nextConfig;
