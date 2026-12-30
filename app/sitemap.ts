import { base, services } from "./data";
export default function sitemap() {
  return ["/", ...services.map((s) => "/" + s.slug)].map((path) => ({
    url: base + path,
  }));
}
