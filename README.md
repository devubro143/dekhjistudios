# DekhJi Studios

**Antigravity** - Read the [project handoff](AGENTS.md) first, especially the Git root warning.

Next.js App Router, TypeScript and local media. Use Node 24 and npm.

## Local
Run npm ci and npm run dev. Open http://localhost:3000.
For a production check run npm run build followed by npm start. Run npm test in another terminal while the server is running on port 3000.

## Deploy
Upload this directory's contents to GitHub with package.json at the repository root. Import the repository into Vercel as Next.js. Leave build and output settings at their defaults. Before deploying, set WHATSAPP_NUMBER in both Preview and Production to the full international phone number, digits only. Do not prefix this variable with NEXT_PUBLIC_. Redeploy after setting it. For a custom domain set NEXT_PUBLIC_SITE_URL to its full HTTPS origin and redeploy. Otherwise the Vercel production domain is used when available.

## Leads
By default the visitor reviews and sends a prefilled WhatsApp draft. Their details enter the WhatsApp URL when they choose to continue. No lead is stored on the server in this mode.

For database collection, run schema.sql once in a private PostgreSQL database. Use a restricted server role with insert and necessary conflict-check permissions. Set DATABASE_URL as a server-only environment variable with TLS enabled and rebuild. For local development use .env.local. Review enquiries in the database ordered by received descending. No email notifications are configured. Set up rate limiting on POST /api/enquiry before collecting public leads. Existing ChatGPT Sites records are separate.

## Editing
Services and pricing live in app/data.ts. Set WHATSAPP_NUMBER on the server with the country code to configure the business destination in app/contact/whatsapp/route.ts. The destination is visible on opening WhatsApp. Never use a personal secret as a contact link. The footer email and modal are in app/interactive.tsx. Media and fonts live in public. Confirm pricing, phone number, email and media permissions before launch.
