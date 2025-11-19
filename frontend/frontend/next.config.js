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
      // 👇 [Render 서버 설정] https와 http 둘 다 허용해야 합니다.
      {
        protocol: "https",
        hostname: "nb06-howdoilook-team2.onrender.com",
      },
      {
        protocol: "http", // 👈 이 부분이 빠져서 에러가 났던 것입니다!
        hostname: "nb06-howdoilook-team2.onrender.com",
      },
    ],
    domains: ["example.com"],
  },
};

export default nextConfig;
