import { Play, MapPin, Plus } from "lucide-react";
import { meta, common, services, profile } from "./data";
import { Start, PlayFilm, Plans } from "./interactive";
import { Faq, Poster, Spark } from "./sections";
export const metadata = meta(
  "DekhJi Studios | Podcast Clipping, UGC & Video Studio in Jaipur",
  "Podcast clips for Indian creators, on-camera UGC and founder interviews in Jaipur. Watch short concept reels, compare packages and send Devendra Gupta your brief.",
);
function Stamp() {
  return (
    <div className="stamp" aria-hidden="true">
      <svg viewBox="0 0 140 140">
        <defs>
          <path id="ring" d="M70 70m-49 0a49 49 0 1 1 98 0a49 49 0 1 1 -98 0" />
        </defs>
        <text>
          <textPath href="#ring" textLength="306">
            MADE IN JAIPUR ✦ MADE IN JAIPUR ✦{" "}
          </textPath>
        </text>
      </svg>
      <svg viewBox="0 0 140 140">
        <path d="M28 70Q69 24 112 70Q68 116 28 70" fill="#191638" />
        <path fill="#fff8ec" d="M35 70Q70 35 105 70Q70 105 35 70" />
        <circle id="iris" cx="70" cy="70" r="15" fill="#f64b21" />
      </svg>
    </div>
  );
}
const tape = [
  "Podcast clips",
  "UGC videos",
  "Business stories",
  "Reels & Shorts",
  "On-location shoots",
];
export default function Home() {
  return (
    <main id="main">
      <section className="wrap hero">
        <div className="copy">
          <div className="label local">
            <MapPin size={18} strokeWidth={2.8} />
            Video studio in Jaipur, India
          </div>
          <h1>
            Short videos.
            <br />
            <em>
              Big{" "}
              <span>
                stories.
                <svg
                  viewBox="0 0 340 27"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 23Q112 -3 329 4Q343 7 336 10Q129 8 13 26ZM92 25Q176 10 291 14L309 18Q186 16 92 25"
                    fill="currentColor"
                  />
                </svg>
              </span>
            </em>
          </h1>
          <p>
            We turn podcasts, products and local businesses into short videos
            for Instagram and YouTube.
          </p>
          <div className="actions">
            <PlayFilm className="pill">
              <Play size={19} fill="currentColor" />
              Play showreel
            </PlayFilm>
            <a className="line" href="#services">
              Our services
            </a>
          </div>
        </div>
        <div className="art">
          <img
            width="1180"
            height="1180"
            fetchPriority="high"
            src="/jaipur-1180.webp"
            srcSet="/jaipur-680.webp 680w, /jaipur-1180.webp 1180w"
            sizes="(max-width:760px) 94vw, 48vw"
            alt="A filmmaker with a vintage camcorder in a collage of Jaipur’s Hawa Mahal"
          />
          <Stamp />
          <svg className="doodle" viewBox="0 0 100 104" aria-hidden="true">
            <path
              d="M39 2Q39 42 6 49Q38 50 42 93Q45 52 78 47Q42 40 39 2Z"
              stroke="currentColor"
              strokeWidth="5"
              fill="none"
            />
            <path d="M80 0Q80 23 61 25Q82 24 84 44Q84 24 100 21Q82 21 80 0" />
          </svg>
        </div>
      </section>
      <div className="band" aria-hidden="true">
        <div>
          {[0, 1, 2, 3].map((n) => (
            <div className="track" key={n}>
              {tape.map((t) => (
                <span key={t}>
                  <Spark />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <section id="work" className="wrap block work">
        <div className="workhead">
          <h2>
            In the cut<em>.</em>
          </h2>
          <p>
            Auto-plays quietly on scroll, pauses when you leave. Tap for sound.
          </p>
        </div>
        <div className="posters">
          {services.map((s, i) => (
            <Poster key={s.slug} i={i} />
          ))}
        </div>
      </section>
      <section id="services" className="dark block">
        <div className="wrap split">
          <div>
            <h2>
              What we do<em>.</em>
            </h2>
            <p className="script">One story, many cuts.</p>
          </div>
          <div>
            {services.map((s, i) => (
              <a className="service" key={s.slug} href={"/" + s.slug}>
                <h3>
                  {
                    [
                      "Podcast clipping",
                      "UGC for brands",
                      "Jaipur business stories",
                    ][i]
                  }
                  <Plus />
                </h3>
                <p>
                  {
                    [
                      "Send your episode from anywhere in India. We find the moments worth sharing, edit the clips and add captions.",
                      "A real question, a product in use and a host on camera. Shot in Jaipur for your brand’s own channels.",
                      "Founder interviews and workshop visits that show how a local business actually works.",
                    ][i]
                  }
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>
      <Plans showPricingLink />
      <section className="about" id="about">
        <div className="wrap split">
          <div>
            <Spark />
            <h2>Meet the studio.</h2>
            <div className="profile-chip">
              <div className="avatar" aria-hidden="true">
                {profile.photo ? (
                  <img src={profile.photo} alt={profile.name} />
                ) : (
                  profile.initials
                )}
              </div>
              <div>
                <strong>{profile.name}</strong>
                <span>{profile.role}</span>
                <small>{profile.location}</small>
              </div>
            </div>
          </div>
          <div>
            {profile.bio.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <div className="actions">
              <Start>Work with me</Start>
              <a className="line" href="/about">
                Full creator profile
              </a>
            </div>
          </div>
        </div>
      </section>
      <Faq items={common} />
    </main>
  );
}
