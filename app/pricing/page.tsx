import { Check } from "lucide-react";
import {
  meta,
  services,
  plans,
  contentStudio,
  common,
} from "../data";
import { Chat, Start } from "../interactive";
import { Faq } from "../sections";

export const metadata = meta(
  "Pricing & Content Studio | DekhJi Studios",
  "Compare podcast clipping, UGC shoot, founder film and Content Studio monthly packages from DekhJi Studios in Jaipur.",
  "pricing",
);

export default function PricingPage() {
  return (
    <main id="main">
      <section className="wrap pagehead">
        <a className="line" href="/">
          Back to home
        </a>
        <p className="label">Transparent INR packages</p>
        <h1>
          Pricing<em>.</em>
        </h1>
        <p>
          Pick a one-off shoot, a podcast clipping batch or a monthly Content
          Studio desk. Final scope and dates are confirmed before work begins.
        </p>
      </section>

      {services.map((s, i) => (
        <section
          key={s.slug}
          id={s.slug}
          className={"block pricing-band " + (i % 2 === 1 ? "tinted" : "")}
        >
          <div className="wrap">
            <div className="pricetop">
              <div>
                <p className="label">{s.scope}</p>
                <h2>
                  {s.name}
                  <em>.</em>
                </h2>
              </div>
              <a className="line" href={"/" + s.slug}>
                How it works
              </a>
            </div>
            <div className={"prices " + (i === 2 ? "wide" : "")}>
              {plans[i].map((p, j) => (
                <article key={p.title}>
                  <span className="label">{p.title}</span>
                  <h3>{p.price}</h3>
                  <b>{p.unit}</b>
                  <p>{p.detail}</p>
                  <Chat
                    service={i}
                    plan={p.title}
                    className={j === 1 ? "orange" : "outline"}
                  />
                  <Start service={i} plan={p.title} className="instead">
                    Send a brief
                  </Start>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section id="content-studio" className="block dark">
        <div className="wrap split">
          <div>
            <p className="label studio-tag">{contentStudio.name}</p>
            <h2>
              {contentStudio.title}
              <em>.</em>
            </h2>
            <p className="script">Consistent reels, one team.</p>
          </div>
          <div className="studio-panel">
            <div className="studio-price-row">
              <strong>{contentStudio.price}</strong>
              <span>{contentStudio.unit}</span>
            </div>
            <p>{contentStudio.detail}</p>
            <ul className="studio-list dark-list">
              {contentStudio.includes.map((item) => (
                <li key={item}>
                  <Check size={18} strokeWidth={2.6} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="note">{contentStudio.note}</p>
            <div className="actions">
              <Chat slug={contentStudio.slug} className="orange">
                Ask on WhatsApp
              </Chat>
              <Start service={3} plan={contentStudio.name} className="ghost">
                Send a brief
              </Start>
            </div>
          </div>
        </div>
      </section>

      <Faq items={common} />
    </main>
  );
}
