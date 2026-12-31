import { MapPin, Languages, Mail } from "lucide-react";
import { meta, profile, services } from "../data";
import { Chat, Start } from "../interactive";
import { Poster, Spark } from "../sections";

export const metadata = meta(
  "About Devendra Gupta | DekhJi Studios, Jaipur",
  "Meet Devendra Gupta — founder, host and video editor behind DekhJi Studios in Jaipur. Podcast clipping across India and on-location shoots in Jaipur.",
  "about",
);

export default function AboutPage() {
  return (
    <main id="main">
      <section className="wrap profile-hero">
        <div className="profile-copy">
          <a className="line" href="/">
            Back to home
          </a>
          <p className="label">
            <MapPin size={16} strokeWidth={2.6} aria-hidden="true" />
            {profile.location}
          </p>
          <h1>
            Devendra
            <br />
            <em>Gupta.</em>
          </h1>
          <p className="role-line">{profile.role} · DekhJi Studios</p>
          <div className="meta-chips">
            <span>
              <Languages size={15} strokeWidth={2.4} aria-hidden="true" />
              {profile.languages.join(" · ")}
            </span>
            <a href={"mailto:" + profile.email}>
              <Mail size={15} strokeWidth={2.4} aria-hidden="true" />
              {profile.email}
            </a>
          </div>
          <div className="actions">
            <Start>Work with me</Start>
            <Chat className="outline">Ask on WhatsApp</Chat>
          </div>
          {profile.socials.length > 0 && (
            <div className="social-row">
              {profile.socials.map((s) => (
                <a
                  key={s.label}
                  className="line"
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.label}
                </a>
              ))}
            </div>
          )}
        </div>
        <div className="profile-portrait">
          <div className="portrait-frame">
            {profile.photo ? (
              <img src={profile.photo} alt={profile.name} />
            ) : (
              <div className="portrait-monogram" aria-label={profile.name}>
                <Spark />
                <strong>{profile.initials}</strong>
                <span>{profile.name}</span>
                <small>Jaipur · Creator & Editor</small>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="about">
        <div className="wrap split">
          <div>
            <Spark />
            <h2>{profile.headline}</h2>
          </div>
          <div>
            {profile.bio.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <div className="actions">
              <a className="pill" href="/pricing">
                See pricing & Content Studio
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap block">
        <div className="workhead">
          <h2>
            Featured cuts<em>.</em>
          </h2>
          <p>
            Scroll to preview quietly. Tap any frame to watch with sound.
          </p>
        </div>
        <div className="posters">
          {services.map((s, i) => (
            <Poster key={s.slug} i={i} />
          ))}
        </div>
      </section>
    </main>
  );
}
