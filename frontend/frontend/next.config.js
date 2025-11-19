import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const nextConfig = {
  reactStrictMode: true,
  sassOptions: {
    includePaths: [path.join(__dirname, "styles")],
    prependData: `@use "src/styles/utils.scss" as *;`,
  },
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "4000",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "3000",
      },
      {
        protocol: "https",
        hostname: "sprint-be-project.s3.ap-northeast-2.amazonaws.com",
      },
      // 👇 [추가됨] Render 배포 서버 주소 허용 설정
      {
        protocol: "https",
        hostname: "nb06-howdoilook-team2.onrender.com",
      },
    ],
    domains: ["example.com"],
  },
};

export default nextConfig;
