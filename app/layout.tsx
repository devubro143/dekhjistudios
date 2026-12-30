import "./globals.css";
import { base, services } from "./data";
import { Shell } from "./interactive";
export const metadata = {
  metadataBase: new URL(base),
  icons: { icon: "/favicon.svg" },
};
const studio = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": base + "/#studio",
      name: "DekhJi Studios",
      url: base + "/",
      logo: base + "/brand-icon.png",
      founder: { "@type": "Person", name: "Devendra Gupta" },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jaipur",
        addressRegion: "Rajasthan",
        addressCountry: "IN",
      },
      areaServed: ["Jaipur", "India"],
      knowsAbout: services.map((s) => s.name),
    },
    {
      "@type": "WebSite",
      "@id": base + "/#site",
      name: "DekhJi Studios",
      url: base + "/",
      publisher: { "@id": base + "/#studio" },
    },
  ],
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <link
          rel="preload"
          href="/type/condensed.woff"
          as="font"
          type="font/woff"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(studio) }}
        />
      </head>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
