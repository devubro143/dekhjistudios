import { services, plans } from "../../data";
export const dynamic = "force-dynamic";

// Only used by the server. This business destination is visible when WhatsApp opens.
function destination() {
  const digits = (process.env.WHATSAPP_NUMBER || "").replace(/\D/g, "");
  if (!/^[1-9]\d{7,14}$/.test(digits)) return null;
  const number = digits;
  return "https://wa.me/" + number;
}

// The draft stays on the visitor's device until they open WhatsApp.
export function POST() {
  const target = destination();
  if (!target) return unavailable();
  return Response.json({ destination: target }, {
    headers: { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" }
  });
}

export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const i = services.findIndex(
    (service) => service.slug === params.get("service"),
  );
  const plan = plans[i]?.find((entry) => entry.title === params.get("plan"));
  const service = [
    "podcast clipping",
    "a UGC video shoot in Jaipur",
    "a Jaipur business story",
  ][i];
  const intro = "Hi Devendra! I found DekhJi Studios through your website.";
  const interest = service
    ? " I'm interested in " +
      service +
      (plan
        ? " (" +
          plan.title +
          (plan.price !== "Custom" ? " · " + plan.price : "") +
          ")"
        : "") +
      "."
    : " I'd like to discuss a video project.";
  const ask =
    [
      "What should I send for the first edit?",
      "What dates are available for a shoot?",
      "Could you share a quote and the next steps?",
    ][i] || "Could you help me choose a package?";
  const target = destination();
  if (!target) return unavailable();
  const url = new URL(target);
  url.searchParams.set("text", intro + interest + " " + ask);
  return new Response(null, {
    status: 302,
    headers: {
      Location: url.href,
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
      "Referrer-Policy": "no-referrer",
    },
  });
}

function unavailable() {
  return new Response("WhatsApp is unavailable. Please email devendra01032006@gmail.com to discuss your project.", {
    status: 503,
    headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}
