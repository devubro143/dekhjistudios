import { Plus, Play } from "lucide-react";
import { services } from "./data";
import { PlayFilm } from "./interactive";
export function Faq({ items }: { items: string[][] }) {
  return (
    <section id="faq" className="block wrap split">
      <h2>
        Good to know<em>.</em>
      </h2>
      <div>
        {items.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Plus />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
export function Poster({ i }: { i: number }) {
  const s = services[i];
  return (
    <PlayFilm className="poster" index={i}>
      <img
        src={"/shot-" + i + ".webp"}
        width="547"
        height="941"
        alt={s.alt}
        loading="lazy"
      />
      <span className="time">0:08</span>
      <span className="play">
        <Play size={22} fill="currentColor" />
      </span>
      <span className="cap">
        <small>{s.name}</small>
        <strong>{s.project}</strong>
      </span>
    </PlayFilm>
  );
}
export function Spark() {
  return (
    <svg
      viewBox="0 0 40 40"
      width="32"
      height="32"
      aria-hidden="true"
      className="spark"
    >
      <path
        d="M20 0v40M0 20h40M6 6l28 28M6 34L34 6"
        stroke="currentColor"
        strokeWidth="6.2"
      />
    </svg>
  );
}
