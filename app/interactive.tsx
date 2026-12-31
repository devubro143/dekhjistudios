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
  Plus,
  ChevronDown,
} from "lucide-react";
import { services, plans, direct } from "./data";
type Modal = { kind: "brief" | "reel"; index: number; plan?: string };
const Show = createContext<(m: Modal) => void>(() => {});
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
function Chat({
  service,
  plan,
  className = "orange",
}: {
  service?: number;
  plan?: string;
  className?: string;
}) {
  const params = new URLSearchParams();
  if (service !== undefined) params.set("service", services[service].slug);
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
        if (service === undefined) {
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
      {plan ? "Ask on WhatsApp" : "WhatsApp"}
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
        index < 0 ? "Play studio showreel" : "Watch " + services[index].project
      }
      className={className}
      onClick={() => show({ kind: "reel", index })}
    >
      {children}
    </button>
  );
}
export function Plans({
  initial = 0,
  single = false,
}: {
  initial?: number;
  single?: boolean;
}) {
  const [i, choose] = useState(initial);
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
              {["Podcast clips", "UGC", "Stories"].map((s, j) => (
                <button
                  aria-pressed={i === j}
                  key={s}
                  onClick={() => choose(j)}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className={"prices " + (i === 2 ? "wide" : "")} aria-live="polite">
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
        <p className="note">
          {
            [
              "One revision per batch. The 12-clip plans cover up to two episodes and 120 minutes of footage in total.",
              "Includes organic use on your brand’s channels. Paid ads, raw files and extra locations are quoted separately.",
              "Have a story tip? Send it through the same form for editorial consideration.",
            ][i]
          }
        </p>
      </div>
    </section>
  );
}
function Brief({ selection }: { selection: Modal }) {
  const [i, pick] = useState(selection.index),
    [plan, setPlan] = useState(selection.plan || ""),
    [status, update] = useState(""),
    id = useRef("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    update("sending");
    if (direct) {
      const message = [
        "Hi Devendra! I found DekhJi Studios through your website.",
        services[i].name,
        plan,
        data.name,
        data.email,
        data.brief,
      ]
        .filter(Boolean)
        .join("\n");
      try {
        const res = await fetch("/contact/whatsapp", { method: "POST" });
        if (!res.ok) throw new Error();
        const { destination } = await res.json();
        const url = new URL(destination);
        if (url.origin !== "https://wa.me" || !/^\/\d+$/.test(url.pathname)) throw new Error();
        url.searchParams.set("text", message);
        window.location.assign(url.href);
        update("");
      } catch {
        update("error");
      }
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
          project: services[i].name,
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
          </select>
          <ChevronDown size={18} />
        </span>
      </label>
      {plan && (
        <div className="picked">
          {plan} · {plans[i].find((p) => p.title === plan)?.price}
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
          rows={4}
          placeholder={
            [
              "Tell us about your podcast, episode length and goals.",
              "Tell us about your product, shoot location and timeline.",
              "Tell us about the business and the story behind it.",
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
          {direct ? <>Couldn’t open WhatsApp. Email <a className="line" href="mailto:devendra01032006@gmail.com">Devendra</a> instead.</> : "Couldn’t save the brief. Check your details and try again."}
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
  const mix = m.index < 0;
  useEffect(() => {
    const el = d.current!;
    el.showModal();
    document.body.style.overflow = "hidden";
    return () => {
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
              {mix ? "Studio showreel" : services[m.index].project}
            </h3>
            <video
              autoPlay
              playsInline
              muted
              controls
              aria-label="Silent motion concept"
              src={mix ? "/showreel.mp4" : "/reel-" + m.index + ".mp4"}
            />
            <p>Concept edit · AI imagery · No audio</p>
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
  ["Work", "work"],
  ["Services", "services"],
  ["Pricing", "pricing"],
  ["About", "about"],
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
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header>
        <div className="wrap top">
          <a href="/" aria-label="DekhJi Studios home">
            <img src="/logo.svg" width="154" height="60" alt="DekhJi Studios" />
          </a>
          <nav id="menu" className={open ? "open" : ""}>
            {nav.map(([name, anchor]) => (
              <a key={name} href={"/#" + anchor} onClick={() => toggle(false)}>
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
                href="mailto:devendra01032006@gmail.com?subject=DekhJi%20Studios%20project%20enquiry"
              >
                devendra01032006@gmail.com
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
            </div>
            <span>© DekhJi Studios · Jaipur, India</span>
          </div>
        </div>
      </footer>
      {m && <Popup m={m} close={() => set(null)} />}
    </Show.Provider>
  );
}
