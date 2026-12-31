export const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export const whatsapp = "https://wa.me/919376813483";
export const direct = process.env.NEXT_PUBLIC_DIRECT === "true";
export const services = [
  {
    slug: "podcast-clipping",
    name: "Podcast clips",
    scope: "Remote · Across India",
    title: "Podcast clipping for Reels & YouTube Shorts in India",
    headline: "Podcast",
    accent: "clipping.",
    desc: "Turn long interviews into vertical clips with a strong opening, checked Hindi or English captions and a cut that keeps the speaker’s meaning intact.",
    project: "The first customer",
    alt: "A podcast guest talking into a studio microphone",
    idea: "What finally turned a no into a sale? This edit opens with the rejection and lets the speaker deliver the turn.",
    example:
      "My first customer? They said no. Three times. So I asked them why.",
    steps: [
      [
        "Send the recording",
        "Share an episode you own or have permission to edit. Tell us who should hear it and flag anything off limits.",
      ],
      [
        "Pick the moments",
        "We use a transcript to shortlist moments, check each quote against the audio and cut around one complete idea.",
      ],
      [
        "Approve the batch",
        "Review vertical cuts with captions. Choose files only, or add scheduling on both Instagram and YouTube.",
      ],
    ],
    faqs: [
      [
        "How long is a podcast clip?",
        "Usually 20–60 seconds in a 9:16 frame. If a point needs more context, we’ll suggest a longer cut before editing.",
      ],
      [
        "Can you edit Hindi and Hinglish podcasts?",
        "Yes. We agree on Devanagari or Roman captions and check names, numbers and technical terms against the recording.",
      ],
      [
        "How much footage can I send?",
        "The 12-clip package covers up to two episodes and 120 minutes of source material in total. We quote extra footage separately.",
      ],
    ],
  },
  {
    slug: "ugc-creator-jaipur",
    name: "UGC videos",
    scope: "On location · Jaipur",
    title: "Male UGC creator in Jaipur for brands & cafés",
    headline: "Creator-led",
    accent: "UGC videos.",
    desc: "Devendra presents your product on camera in Hindi, Hinglish or English. Book a café visit, a practical product demo or a try-on in Jaipur.",
    project: "Jaipur at 3 PM",
    alt: "Creator holding an iced coffee in the Jaipur sunshine",
    idea: "A quick café reel for someone choosing their first order. The close-up shows exactly what goes into the glass.",
    example: "Jaipur. 3 PM. One cold coffee. Extra ice. Less sweet.",
    steps: [
      [
        "Choose the question",
        "What does a buyer ask before they order? Send a product photo, your audience and the one detail you want to show.",
      ],
      [
        "Plan the shoot",
        "We agree on the hook, shots, location and claims in advance. You provide the product and permission to film.",
      ],
      [
        "Get the edits",
        "Receive ready-to-post vertical videos with captions and one revision round. Organic posting on your own channels is included in the licence.",
      ],
    ],
    faqs: [
      [
        "Do I need to pay for influencer reach?",
        "The price covers a video for your brand to publish. A post on a creator’s own page is a separate agreement.",
      ],
      [
        "Can we run a video as a paid ad?",
        "Tell us the channels, territory and length of use. We’ll quote paid usage rights before filming.",
      ],
      [
        "Can you shoot both reels on one visit?",
        "Yes. The pair includes two different ideas at one Jaipur location in one scheduled visit. Additional locations or reshoots are quoted separately.",
      ],
    ],
  },
  {
    slug: "jaipur-business-stories",
    name: "Business stories",
    scope: "Founder interviews · Jaipur",
    title: "Jaipur business stories & founder interview videos",
    headline: "Jaipur",
    accent: "business stories.",
    desc: "Show the people behind a Jaipur business. Devendra hosts a conversation at your shop, studio or workshop and films the work that makes your story yours.",
    project: "One block at a time",
    alt: "A craftsman block-printing fabric by hand in his workshop",
    idea: "A portrait of the rhythm behind block printing. A question about lining up the pattern leads straight to the hands doing the work.",
    example: "One block. One print. Lift. Line up. Repeat. A Bagru story.",
    steps: [
      [
        "Find one turning point",
        "A first customer, a failed product or a family technique makes a good start. Tell us what changed and why.",
      ],
      [
        "Film where it happens",
        "We plan a short interview around your working day. You choose what can be recorded and whose faces can appear.",
      ],
      [
        "Shape the story",
        "Choose a short portrait or an interview with vertical cutdowns. Confirm the edit, publishing plan and usage rights in writing.",
      ],
    ],
    faqs: [
      [
        "Can I nominate a local business?",
        "Yes. Choose Business stories in the project form and tell us the story you’d like us to explore. Submitting an idea does not guarantee a feature.",
      ],
      [
        "What does a business feature cost?",
        "Commissioned films are quoted by shoot time, locations, deliverables and usage. Sponsored features are labelled. Editorial interviews are selected separately.",
      ],
      [
        "Do I need to memorise a script?",
        "No. We agree on the questions beforehand and record a conversation in the language you’re comfortable speaking.",
      ],
    ],
  },
];
export const plans = [
  [
    {
      title: "Paid pilot",
      price: "₹1,200",
      unit: "2 clips",
      detail: "Try two captioned vertical edits from a single recording.",
      service: 0,
    },
    {
      title: "Clips only",
      price: "₹6,500",
      unit: "12 clips / month",
      detail: "Weekly batches, caption checks and files ready to upload.",
      service: 0,
    },
    {
      title: "Clips + posting",
      price: "₹10,000",
      unit: "12 clips / month",
      detail:
        "24 scheduled posts across Instagram and YouTube, plus a monthly report.",
      service: 0,
    },
  ],
  [
    {
      title: "Single demo",
      price: "₹2,000",
      unit: "From · 1 video",
      detail: "One product, one clear demo, one vertical edit.",
      service: 1,
    },
    {
      title: "Jaipur shoot",
      price: "₹4,500",
      unit: "2 videos",
      detail: "Two concepts filmed at one location in one visit.",
      service: 1,
    },
    {
      title: "Product series",
      price: "₹8,000",
      unit: "4 videos",
      detail:
        "Four short videos around a product or collection. Shoot plan agreed in advance.",
      service: 1,
    },
  ],
  [
    {
      title: "Founder film",
      price: "Custom",
      unit: "Project quote",
      detail:
        "A hosted interview, on-location footage and the cuts you need. Share your idea for a quote.",
      service: 2,
    },
  ],
];
export const reels = [
  {
    poster: "/shot-0.webp",
    preview: "/reel-0.mp4",
    full: "/reel-0.mp4",
    duration: "0:08",
    label: "Concept edit · AI imagery · Preview",
  },
  {
    poster: "/shot-1.webp",
    preview: "/reel-1.mp4",
    full: "/reel-1.mp4",
    duration: "0:08",
    label: "Concept edit · AI imagery · Preview",
  },
  {
    poster: "/shot-2.webp",
    preview: "/reel-2.mp4",
    full: "/reel-2.mp4",
    duration: "0:08",
    label: "Concept edit · AI imagery · Preview",
  },
];
export const showreel = {
  src: "/showreel.mp4",
  label: "Studio showreel",
  caption: "Concept edit · AI imagery · Tap sound if muted",
};
export const profile = {
  name: "Devendra Gupta",
  initials: "DG",
  role: "Founder, Host & Video Editor",
  location: "Jaipur, Rajasthan, India",
  languages: ["Hindi", "Hinglish", "English"],
  email: "devendra01032006@gmail.com",
  photo: null as string | null,
  headline: "Built by a creator, for creators & local brands.",
  bio: [
    "Hi, I’m Devendra Gupta — founder and host of DekhJi Studios in Jaipur.",
    "My favourite place to start a shoot is behind the counter. What do customers ask every day? Which product took five tries to get right? Those answers usually become the opening lines of our videos.",
    "I edit podcast clips remotely for creators across India and shoot on-camera UGC and founder stories on location in Jaipur in Hindi, Hinglish and English.",
  ],
  socials: [] as { label: string; url: string }[],
};
export const contentStudio = {
  slug: "content-studio",
  name: "Content Studio",
  title: "Your ongoing short-form content desk",
  price: "Custom",
  unit: "Monthly quote",
  detail:
    "For founders, podcasts and Jaipur brands that want a steady stream of short-form videos — combining fast-paced editing, hooks, shoots and optional posting in one monthly plan.",
  includes: [
    "Monthly hook planning & shoot or episode calendar",
    "Fast-paced vertical edits with checked Hindi / Hinglish / English captions",
    "Mix of podcast clips, founder talking-heads or product demos",
    "Optional scheduling on Instagram Reels & YouTube Shorts",
  ],
  note: "Final monthly INR retainers are quoted by video volume, shoot days and usage rights.",
};
export const common = [
  [
    "Do you work outside Jaipur?",
    "Yes. We edit podcast clips remotely across India. For UGC and founder interviews we usually shoot in Jaipur. Mention travel in your brief for any other location.",
  ],
  [
    "What happens after I send a brief?",
    "Devendra reviews your project and follows up by email to agree on the scope, price, usage rights and delivery date. A brief alone doesn’t book a shoot.",
  ],
  [
    "How do payments and revisions work?",
    "We confirm the quote before work starts. A 50% advance books production, with the balance due before release. One consolidated revision per batch is included.",
  ],
  [
    "What does publishing include?",
    "For the 12-clip posting plan, we write captions and titles, schedule each approved edit on both platforms and share a monthly performance summary. Community replies and ad management are separate.",
  ],
];
export function meta(title: string, description: string, path = "") {
  const url = base + "/" + path;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      type: "website",
      siteName: "DekhJi Studios",
      url,
      locale: "en_IN",
      images: [
        {
          url: base + "/studio-card.jpg",
          width: 1200,
          height: 630,
          alt: "DekhJi Studios, Jaipur",
        },
      ],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [base + "/studio-card.jpg"],
    },
  };
}
