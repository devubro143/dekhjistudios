import { notFound } from "next/navigation";
import { services, base, meta } from "../data";
import { Faq, Poster } from "../sections";
import { Start, Plans } from "../interactive";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const entry = services.find((s) => s.slug === slug);
  if (!entry) return {};
  return meta(entry.title + " | DekhJi Studios", entry.desc, slug);
}
export default async function Service({ params }: Props) {
  const { slug } = await params,
    i = services.findIndex((s) => s.slug === slug);
  if (i < 0) notFound();
  const s = services[i];
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: s.name,
    name: s.title,
    url: base + "/" + slug,
    description: s.desc,
    provider: { "@id": base + "/#studio" },
    areaServed: i ? "Jaipur" : "India",
  };
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      />
      <section className="wrap entry">
        <div>
          <a className="line" href="/#services">
            All services
          </a>
          <p className="label">{s.scope}</p>
          <h1>
            {s.headline}
            <br />
            <em>{s.accent}</em>
          </h1>
          <p>{s.desc}</p>
          <div className="actions">
            <Start service={i}>Send a brief</Start>
            <a className="line" href="#pricing">
              See packages
            </a>
          </div>
        </div>
        <div>
          <Poster i={i} />
          <p className="note">Studio concept · {s.idea}</p>
        </div>
      </section>
      <section className="block dark">
        <div className="wrap">
          <h2>
            How it works<em>.</em>
          </h2>
          <div className="steps">
            {s.steps.map(([h, d]) => (
              <div key={h}>
                <h3>{h}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Plans initial={i} single />
      <Faq items={s.faqs} />
    </main>
  );
}
