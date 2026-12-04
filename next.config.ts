import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  // The app's invite message links to /download; /join opens the app if it's
  // installed and otherwise sends people to the store.
  async redirects() {
    return [{ source: "/download", destination: "/join", permanent: false }];
  },
  // The web version of the app is a static export in public/app (built from the
  // app repo with `npm run web:publish`). Its files are served as they are; any
  // other /app/... address is a screen inside the app, so it gets the app's page.
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      fallback: [
        { source: "/app", destination: "/app/index.html" },
        { source: "/app/:path*", destination: "/app/index.html" },
      ],
    };
  },
};

export default nextConfig;
