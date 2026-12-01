# Quantalyt Website

Production Next.js (App Router + TypeScript + Tailwind CSS) website for **Quantalyt**.

## Environment Configuration

Copy `.env.example` to `.env.local` and configure required values:

- `NEXT_PUBLIC_SITE_URL`: Canonical production domain (e.g. `https://quantalyt.com`).
- `NEXT_PUBLIC_CONTACT_EMAIL`: Public business/privacy email address displayed in configurable legal/contact slots.
- `NEXT_PUBLIC_SOCIAL_LINKEDIN` / `NEXT_PUBLIC_SOCIAL_INSTAGRAM` / `NEXT_PUBLIC_SOCIAL_X`: Official social profile URLs.
- **Contact Form Delivery** (configure at least one):
  - **Resend**: `RESEND_API_KEY`, `CONTACT_RECIPIENT_EMAIL`, and optional `CONTACT_FROM_EMAIL`.
  - **Webhook**: `CONTACT_WEBHOOK_URL` and optional `CONTACT_WEBHOOK_SECRET` (sent via `X-Quantalyt-Secret`).
- **Optional Analytics**: `NEXT_PUBLIC_GA_MEASUREMENT_ID` (only loads after visitor grants Analytics cookie consent).

## Adding Content

- **AI Lab Tools**: Add structured metadata to `src/data/ai-lab.ts` and register the interactive workspace component in `src/components/ai-lab/LabToolWorkspace.tsx`.
- **Projects / Case Studies**: Add entries to `src/data/projects.ts` (`isConceptBuild: false` for verified client deployments).
- **Legal Placeholders**: Review and update entity, address, and jurisdiction placeholders inside `src/config/site.ts` prior to public launch.

## Scripts

```bash
npm run dev
npm run typecheck
npm run lint
npm run build
npm run start
```
