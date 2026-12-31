# DekhJi Studios handoff for Antigravity

## Start here

Continue the existing site for Devendra Gupta, a Jaipur video creator. The goal is to turn showreel views into relevant project enquiries. Preserve the existing English copy, visual identity, mobile layout, local media and routes unless Devendra requests changes. Communicate with him in concise Hinglish. Keep work focused on his next instruction.

The original ChatGPT conversation stalled. Its exact failure was never verified. Version 2 of the original ChatGPT Sites source was recovered and adapted from Vinext and Cloudflare to standalone Next.js for GitHub and Vercel. This directory is the working project. The older recovery checkout is separate. No deployment or GitHub push was performed during recovery. Devendra reports that GitHub and Vercel are connected in Antigravity. The target repo, branch, team, domain and deployment status have not been independently verified.

## Critical Git check

At handoff, git rev-parse --show-toplevel resolved to the user's HOME DIRECTORY. This folder has no independent .git directory. Never stage, commit or push from the parent repository. Do not change its remotes. Before a requested push, verify the intended GitHub repo and its history. For an existing remote, clone into an isolated folder and compare before merging these project files. For a new empty repo, initialize Git inside this project only. Verify the top level matches the project, review git remote -v and staged filenames, and exclude credentials, .env files except .env.example, node_modules, .next, .vercel, archives and recovery files. Never force push over existing work.

## Product and code map

- / is the landing page in app/page.tsx. app/layout.tsx includes the global shell, fonts and structured data. app/globals.css controls styling. app/sections.tsx renders shared content.
- app/[slug]/page.tsx renders /podcast-clipping for Indian podcast creators, /ugc-creator-jaipur for brand and cafe shoots and /jaipur-business-stories for founder films.
- app/data.ts is the source of truth for package names, INR prices, inclusions, FAQs and SEO. Podcast packages currently cost INR 1,200, 6,500 and 10,000. UGC packages cost INR 2,000, 4,500 and 8,000. Founder films are quoted individually. Confirm commercial terms with Devendra before changing them.
- app/interactive.tsx handles navigation, pricing, video and brief dialogs, and footer email. app/contact/whatsapp/route.ts builds service and plan specific redirects. Service order is shared by plans, prompts, clips and redirect text. Keep their indices aligned.
- public contains logos, Jaipur images, fonts and licences, studio-card.jpg, showreel.mp4 and reel-0 through reel-2. Preserve concept labels and avoid invented client claims.
- app/robots.ts and app/sitemap.ts generate crawler endpoints. next.config.mjs derives the canonical origin and contact mode at build time.

## Contact behavior

Set the server-only WHATSAPP_NUMBER in Preview and Production with the international country code before deploying. Never commit the number. The brief opens a WhatsApp draft with the visitor's details in the URL. They must tap Send. No server record is created. Keep that disclosure visible and avoid logging draft URLs. Direct WhatsApp links are also available.

Optional storage mode requires a private PostgreSQL database, schema.sql and a server-only DATABASE_URL with TLS. Rebuild after changing it. next.config.mjs derives NEXT_PUBLIC_DIRECT automatically. POST /api/enquiry validates with Zod and deduplicates by UUID. Missing database or write failure returns 503 for valid requests. No automatic email alerts, admin inbox or migration of old leads is included. Before enabling this mode, add rate limiting, review privacy and retention, test a valid insert and duplicate retry in staging, and verify failure handling. Real database writes remain untested.

## Verify and release when requested

1. Use Node 24 and npm. Run npm ci, npm run build, then npm start. In another terminal run npm test against the running server on port 3000. Set TEST_URL for a different origin without a trailing slash. For development use npm run dev.
2. Recovery baseline passed production build, nine HTTP tests and npm audit. Browser checks at 390 and 1440 pixels verified podcast brief drafting with WhatsApp intercepted. No message was sent. Repeat after changes.
3. Use the Next.js preset, package.json at the Vercel project root, default output and npm run build. Keep server routes enabled. For custom domains set NEXT_PUBLIC_SITE_URL to the full HTTPS origin and redeploy. Otherwise verify VERCEL_PROJECT_PRODUCTION_URL is available to avoid localhost metadata.
4. Check preview on mobile and desktop. Test menu, showreel, sample playback, pricing tabs, package selection, dialog close, contact details, draft destination, SEO URLs, sitemap and unknown-route 404. Use synthetic data and stop before sending. Confirm asset permissions and business details before public launch.
5. Report the actual repo, commit, preview and production URLs when available, tests run and remaining issues. Do not claim a live deployment until verified.
