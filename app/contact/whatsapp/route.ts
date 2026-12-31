import { services, plans, contentStudio, whatsapp } from "../../data";
export const dynamic = "force-dynamic";
export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const slug = params.get("service");
  if (slug === contentStudio.slug) {
    const intro = "Hi Devendra! I found DekhJi Studios through your website.";
    const url = new URL(whatsapp);
    url.searchParams.set(
      "text",
      intro +
        " I'm interested in the Content Studio monthly plan. Could you share options, a custom quote and next steps?",
    );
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
  const i = services.findIndex((service) => service.slug === slug);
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
  const url = new URL(whatsapp);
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
