# DueDesk

A mobile-first receivables follow-up product concept for Indian small businesses.

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## What's included
- Responsive public marketing website
- Product preview workspace
- Sample receivables and overdue prioritization
- Add invoice form, search and status filters
- CSV export
- WhatsApp reminder preparation
- Browser-local persistence

## Important launch notes
This is a functional front-end prototype, not yet a multi-user SaaS. Data is stored in the current browser only. Authentication, secure hosted database, team access, production-grade imports, payment collection, billing, privacy policy, terms, support workflows and deployment still need to be implemented and tested before accepting real customer data or payments. The displayed sample metrics are illustrative and the proposed price is not an active offer.

No customer testimonials, compliance certifications or integrations are claimed.


## Phase 1: authentication and business workspace foundation

The repository now includes the initial Supabase foundation:
- `supabase/migrations/001_initial_schema.sql`: profiles, organizations, memberships, signup provisioning and row-level security.
- `src/lib/supabase.js`: browser client bootstrap using public environment variables only.
- `.env.example`: required configuration template.
- `docs/PHASE_1_SETUP.md`: step-by-step Supabase and Vercel setup.

The cloud foundation is **not active until the project owner creates a Supabase project, applies the migration, and adds the environment variables in Vercel**. The current sample invoice workspace still uses browser-local demo data. Do not enter real customer data yet.

Never expose a Supabase service-role/secret key in frontend code or Vercel variables prefixed with `VITE_`.
