const origin =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL &&
    "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL) ||
  "http://localhost:3000";
export default {
  env: {
    NEXT_PUBLIC_SITE_URL: new URL(origin).origin,
    NEXT_PUBLIC_DIRECT: String(!process.env.DATABASE_URL),
  },
  poweredByHeader: false,
};
