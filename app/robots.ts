import { base } from "./data";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/contact/", "/api/"] },
    sitemap: base + "/sitemap.xml",
  };
}
