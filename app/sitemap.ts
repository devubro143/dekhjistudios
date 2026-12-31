import { base, services } from "./data";
export default function sitemap() {
  return [
    "/",
    "/pricing",
    "/about",
    ...services.map((s) => "/" + s.slug),
  ].map((path) => ({
    url: base + path,
  }));
}
