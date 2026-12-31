"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
  type ReactNode,
  type FormEvent,
} from "react";
import {
  Play,
  X,
  Menu,
  MessageCircle,
  Check,
  ChevronDown,
  Volume2,
} from "lucide-react";
import {
  services,
  plans,
  reels,
  showreel,
  contentStudio,
  profile,
  whatsapp,
  direct,
} from "./data";
type Modal = { kind: "brief" | "reel"; index: number; plan?: string };
const Show = createContext<(m: Modal) => void>(() => {});
const ModalOpen = createContext<boolean>(false);
export function Start({
  service,
  plan = "",
  children = "Start a project",
  className = "",
}: {
  service?: number;
  plan?: string;
  children?: ReactNode;
  className?: string;
}) {
  const show = useContext(Show);
  return (
    <button
      className={"pill " + className}
      onClick={() =>
        show({
          kind: "brief",
          index:
            service ??
            Math.max(
              0,
              services.findIndex(
                (s) => window.location.pathname.split("/")[1] === s.slug,
              ),
            ),
          plan,
        })
      }
    >
      {children}
    </button>
  );
}
export function Chat({
  service,
  plan,
  slug,
  className = "orange",
  children,
}: {
  service?: number;
  plan?: string;
  slug?: string;
  className?: string;
  children?: ReactNode;
}) {
  const params = new URLSearchParams();
  if (slug) params.set("service", slug);
  else if (service !== undefined && services[service])
    params.set("service", services[service].slug);
  if (plan) params.set("plan", plan);
  const href =
    "/contact/whatsapp" + (params.size ? "?" + params.toString() : "");
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer nofollow"
      className={"pill " + className}
      onClick={(event) => {
        if (!slug && service === undefined) {
          const current = services.find(
            (s) => window.location.pathname.split("/")[1] === s.slug,
          );
          if (current)
            event.currentTarget.href =
              "/contact/whatsapp?service=" + current.slug;
          else event.currentTarget.href = href;
        }
      }}
    >
      <MessageCircle size={19} strokeWidth={2.4} />
      {children || (plan ? "Ask on WhatsApp" : "WhatsApp")}
    </a>
  );
}
export function PlayFilm({
  index = -1,
  children,
  className = "",
}: {
  index?: number;
  children: ReactNode;
  className?: string;
}) {
  const show = useContext(Show);
  return (
    <button
      aria-label={
        index < 0
          ? "Play studio showreel"
          : "Watch " + services[index].project + " with sound"
      }
      className={className}
      onClick={() => show({ kind: "reel", index })}
    >
      {children}
    </button>
  );
}
export function SmartReel({ index }: { index: number }) {
  const s = services[index];
  const r = reels[index];
  const modalOpen = useContext(ModalOpen);
  const show = useContext(Show);
  const wrapRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const inViewRef = useRef(false);
  const loadedRef = useRef(false);
  const modalOpenRef = useRef(modalOpen);
  const [playing, setPlaying] = useState(false);

  modalOpenRef.current = modalOpen;

  useEffect(() => {
    const el = wrapRef.current;
    const vid = videoRef.current;
    if (!el || !vid) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const pauseVideo = () => {
      if (!vid.paused) vid.pause();
      setPlaying(false);
    };

    const tryPlay = () => {
      if (
        prefersReduced ||
        !inViewRef.current ||
        document.hidden ||
        modalOpenRef.current
      ) {
        pauseVideo();
        return;
      }
      if (!loadedRef.current) {
        vid.src = r.preview;
        loadedRef.current = true;
      }
      const p = vid.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => setPlaying(false));
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        inViewRef.current = entry.isIntersecting && entry.intersectionRatio >= 0.45;
        if (inViewRef.current) tryPlay();
        else pauseVideo();
      },
      { threshold: [0, 0.45, 0.75] },
    );
    observer.observe(el);

    const onVisibility = () => {
      if (document.hidden) pauseVideo();
      else tryPlay();
    };
    const onBlurOrHide = () => pauseVideo();
    const onFocusOrShow = () => {
      if (!document.hidden && inViewRef.current && !modalOpenRef.current)
        tryPlay();
    };
    const onPlaying = () => setPlaying(true);
    const onPause = () => setPlaying(false);

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", onBlurOrHide);
    window.addEventListener("blur", onBlurOrHide);
    window.addEventListener("pageshow", onFocusOrShow);
    window.addEventListener("focus", onFocusOrShow);
    vid.addEventListener("playing", onPlaying);
    vid.addEventListener("pause", onPause);

    return () => {
      pauseVideo();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", onBlurOrHide);
      window.removeEventListener("blur", onBlurOrHide);
      window.removeEventListener("pageshow", onFocusOrShow);
      window.removeEventListener("focus", onFocusOrShow);
      vid.removeEventListener("playing", onPlaying);
      vid.removeEventListener("pause", onPause);
    };
  }, [r.preview]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (modalOpen) {
      if (!vid.paused) vid.pause();
      setPlaying(false);
    } else if (
      inViewRef.current &&
      !document.hidden &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      loadedRef.current
    ) {
      vid.play().catch(() => setPlaying(false));
    }
  }, [modalOpen]);

  return (
    <button
      ref={wrapRef}
      className={"poster" + (playing ? " is-playing" : "")}
      aria-label={"Watch " + s.project + " with sound"}
      onClick={() => show({ kind: "reel", index })}
    >
      <img
        src={r.poster}
        width="547"
        height="941"
        alt={s.alt}
        loading="lazy"
      />
      <video
        ref={videoRef}
        className="preview-video"
        muted
        loop
        playsInline
        preload="none"
        poster={r.poster}
        aria-hidden="true"
      />
      <span className="time">
        {playing ? (
          <>
            <Volume2 size={13} strokeWidth={2.5} aria-hidden="true" />
            Tap for sound
          </>
        ) : (
          r.duration
        )}
      </span>
      <span className="play" aria-hidden="true">
        <Play size={22} fill="currentColor" />
      </span>
      <span className="cap">
        <small>{s.name}</small>
        <strong>{s.project}</strong>
      </span>
    </button>
  );
}
export function Plans({
  initial = 0,
  single = false,
  showPricingLink = false,
}: {
  initial?: number;
  single?: boolean;
  showPricingLink?: boolean;
}) {
  const [i, choose] = useState(initial);
  const isStudio = i === 3;
  return (
    <section id="pricing" className="block pricing">
      <div className="wrap">
        <div className="pricetop">
          <h2>
            {single ? "Packages" : "Pricing"}
            <em>.</em>
          </h2>
          {!single && (
            <div className="switch" role="group" aria-label="Choose service">
              {["Podcast clips", "UGC", "Stories", "Content Studio"].map(
                (s, j) => (
                  <button
                    aria-pressed={i === j}
                    key={s}
                    onClick={() => choose(j)}
                  >
                    {s}
                  </button>
                ),
              )}
            </div>
          )}
        </div>
        {isStudio ? (
          <div className="prices wide" aria-live="polite">
            <article className="studio-card">
              <span className="label">{contentStudio.name}</span>
              <h3>{contentStudio.price}</h3>
              <b>{contentStudio.unit}</b>
              <p>{contentStudio.detail}</p>
              <ul className="studio-list">
                {contentStudio.includes.map((item) => (
                  <li key={item}>
                    <Check size={17} strokeWidth={2.6} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <Chat slug={contentStudio.slug} className="orange">
                Ask on WhatsApp
              </Chat>
              <Start service={3} plan={contentStudio.name} className="instead">
                Send a brief
              </Start>
            </article>
          </div>
        ) : (
          <div
            className={"prices " + (i === 2 ? "wide" : "")}
            aria-live="polite"
          >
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
        )}
        <div className="pricefoot">
          <p className="note">
            {isStudio
              ? contentStudio.note
              : [
                  "One revision per batch. The 12-clip plans cover up to two episodes and 120 minutes of footage in total.",
                  "Includes organic use on your brand’s channels. Paid ads, raw files and extra locations are quoted separately.",
                  "Have a story tip? Send it through the same form for editorial consideration.",
                ][i]}
          </p>
          {showPricingLink && (
            <a className="line" href="/pricing">
              Compare all packages
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
function Brief({ selection }: { selection: Modal }) {
  const [i, pick] = useState(selection.index),
    [plan, setPlan] = useState(selection.plan || ""),
    [status, update] = useState(""),
    id = useRef("");
  const isStudio = i === 3;
  const serviceName = isStudio ? contentStudio.name : services[i].name;
  const pickedPrice = isStudio
    ? contentStudio.price
    : plans[i]?.find((p) => p.title === plan)?.price;
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    update("sending");
    if (direct) {
      const message = [
        "Hi Devendra! I found DekhJi Studios through your website.",
        serviceName,
        plan && plan !== serviceName ? plan : "",
        data.name,
        data.email,
        data.brief,
      ]
        .filter(Boolean)
        .join("\n");
      window.location.assign(whatsapp + "?text=" + encodeURIComponent(message));
      update("");
      return;
    }
    try {
      if (!id.current) id.current = crypto.randomUUID();
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          id: id.current,
          plan,
          project: serviceName,
        }),
      });
      if (!res.ok || !((await res.json()) as { received: boolean }).received)
        throw Error();
      update("done");
    } catch {
      update("error");
    }
  }
  if (status === "done")
    return (
      <div className="done" role="status">
        <Check size={46} />
        <h2 id="dialog-title">
          Brief received<em>.</em>
        </h2>
        <p>
          Thanks for sharing your idea. Devendra will review your brief and
          follow up by email.
        </p>
      </div>
    );
  return (
    <form onSubmit={submit}>
      <h2 id="dialog-title">
        Start a project<em>.</em>
      </h2>
      <p>Tell Devendra what you’d like to make.</p>
      <div className="fields">
        <label>
          Name
          <input
            name="name"
            required
            minLength={2}
            maxLength={80}
            autoComplete="name"
            placeholder="Your name"
          />
        </label>
        <label>
          Email{direct ? " (optional)" : ""}
          <input
            name="email"
            required={!direct}
            type="email"
            maxLength={254}
            autoComplete="email"
            placeholder="you@brand.com"
          />
        </label>
      </div>
      <label>
        Service
        <span className="select">
          <select
            value={i}
            onChange={(e) => {
              pick(+e.target.value);
              setPlan("");
            }}
          >
            {services.map((s, k) => (
              <option key={k} value={k}>
                {s.name}
              </option>
            ))}
            <option value={3}>{contentStudio.name}</option>
          </select>
          <ChevronDown size={18} />
        </span>
      </label>
      {plan && (
        <div className="picked">
          {plan}
          {pickedPrice ? " · " + pickedPrice : ""}
          <button
            type="button"
            onClick={() => setPlan("")}
            aria-label="Remove package"
          >
            <X size={16} />
          </button>
        </div>
      )}
      <label>
        Project brief
        <textarea
          name="brief"
          required
          minLength={8}
          maxLength={1600}
          rows={3}
          placeholder={
            [
              "Tell us about your podcast, episode length and goals.",
              "Tell us about your product, shoot location and timeline.",
              "Tell us about the business and the story behind it.",
              "Tell us how many videos you need each month and your goals.",
            ][i]
          }
        />
      </label>
      <input type="hidden" name="url" value="" />
      <p className="note">
        {direct
          ? "Your details will open in a WhatsApp draft. Review it and tap Send. This site doesn’t save your draft."
          : "We’ll store your details to reply to this enquiry. No payment or booking is made here."}
      </p>
      {status === "error" && (
        <p role="alert">
          Couldn’t save the brief. Check your details and try again.
        </p>
      )}
      <button className="pill" disabled={status === "sending"}>
        {status === "sending"
          ? (direct ? "Opening WhatsApp…" : "Sending…")
          : direct
            ? "Continue to WhatsApp"
            : "Send brief"}
      </button>
    </form>
  );
}
function Popup({ m, close }: { m: Modal; close: () => void }) {
  const d = useRef<HTMLDialogElement>(null);
  const vidRef = useRef<HTMLVideoElement>(null);
  const mix = m.index < 0;
  useEffect(() => {
    const el = d.current!;
    el.showModal();
    document.body.style.overflow = "hidden";
    const pause = () => {
      if (vidRef.current && !vidRef.current.paused) vidRef.current.pause();
    };
    const onVisibility = () => {
      if (document.hidden) pause();
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", pause);
    window.addEventListener("blur", pause);
    return () => {
      pause();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", pause);
      window.removeEventListener("blur", pause);
      el.close();
      document.body.style.overflow = "";
    };
  }, []);
  return (
    <dialog
      ref={d}
      className={m.kind}
      aria-labelledby="dialog-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === d.current) close();
      }}
    >
      <div className="inside">
        <button aria-label="Close dialog" className="close" onClick={close}>
          <X />
        </button>
        {m.kind === "brief" ? (
          <Brief selection={m} />
        ) : (
          <>
            <h3 id="dialog-title">
              {mix ? showreel.label : services[m.index].project}
            </h3>
            <video
              ref={vidRef}
              autoPlay
              playsInline
              controls
              aria-label={
                mix
                  ? "Studio showreel video"
                  : services[m.index].project + " video"
              }
              src={mix ? showreel.src : reels[m.index].full}
            />
            <p>{mix ? showreel.caption : reels[m.index].label}</p>
            <span className="sr">
              {(mix ? services : [services[m.index]])
                .map((x) => x.example)
                .join(" ")}
            </span>
          </>
        )}
      </div>
    </dialog>
  );
}
const nav = [
  ["Work", "/#work"],
  ["Services", "/#services"],
  ["Pricing", "/pricing"],
  ["About", "/about"],
];
export function Shell({ children }: { children: ReactNode }) {
  const [m, set] = useState<Modal | null>(null),
    [open, toggle] = useState(false);
  useEffect(() => {
    const move = (event: PointerEvent) => {
      let eye = document.getElementById("iris");
      if (!eye) return;
      let r = eye.parentElement!.getBoundingClientRect(),
        dx = event.clientX - r.x - r.width / 2,
        dy = event.clientY - r.y - r.height / 2,
        dist = Math.max(1, Math.hypot(dx, dy));
      eye.style.transform =
        "translate(" + (dx / dist) * 7 + "px," + (dy / dist) * 3 + "px)";
    };
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") toggle(false);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("keydown", close);
    };
  }, []);
  return (
    <Show.Provider
      value={(x) => {
        toggle(false);
        set(x);
      }}
    >
      <ModalOpen.Provider value={Boolean(m)}>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header>
          <div className="wrap top">
            <a href="/" aria-label="DekhJi Studios home">
              <img
                src="/logo.svg"
                width="154"
                height="60"
                alt="DekhJi Studios"
              />
            </a>
            <nav id="menu" className={open ? "open" : ""}>
              {nav.map(([name, href]) => (
                <a key={name} href={href} onClick={() => toggle(false)}>
                  {name}
                </a>
              ))}
            </nav>
            <div className="actions">
              <Chat />
              <button
                className="mobile"
                aria-controls="menu"
                aria-expanded={open}
                aria-label="Toggle menu"
                onClick={() => toggle(!open)}
              >
                {open ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </header>
        {children}
        <footer>
          <div className="wrap">
            <div className="last">
              <h2>
                Got a story<em>?</em>
              </h2>
              <div className="channels">
                <Chat />
                <a
                  className="line"
                  href={
                    "mailto:" +
                    profile.email +
                    "?subject=DekhJi%20Studios%20project%20enquiry"
                  }
                >
                  {profile.email}
                </a>
              </div>
            </div>
            <div className="foot">
              <a href="/">
                <img
                  src="/cream.svg"
                  width="154"
                  height="60"
                  alt="DekhJi Studios"
                />
              </a>
              <div>
                {services.map((s) => (
                  <a key={s.slug} href={"/" + s.slug}>
                    {s.name}
                  </a>
                ))}
                <a href="/pricing">Pricing</a>
                <a href="/about">About</a>
              </div>
              <span>© DekhJi Studios · Jaipur, India</span>
            </div>
          </div>
        </footer>
        {m && <Popup m={m} close={() => set(null)} />}
      </ModalOpen.Provider>
    </Show.Provider>
  );
}
