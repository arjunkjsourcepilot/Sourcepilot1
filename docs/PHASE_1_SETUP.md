# DueDesk Phase 1: Supabase foundation

This phase establishes authentication infrastructure and private business workspaces. It does not yet connect the sample invoice screen to cloud data.

## 1. Create a Supabase project

1. Open https://supabase.com/ and create a project.
2. Choose a strong database password and save it somewhere private.
3. Wait for the project to finish provisioning.
4. In Project Settings -> API, copy the Project URL and the publishable key (or legacy anon key).

## 2. Add the environment variables

For local development, copy `.env.example` to `.env.local` and fill in:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

For the deployed Vercel project, add the same two variables under Project -> Settings -> Environment Variables, for Production, Preview and Development, then redeploy.

Only the publishable/anon key belongs in the browser. Never expose the service_role or secret key.

## 3. Apply the database migration

In Supabase -> SQL Editor, open a new query, paste the full contents of:

`supabase/migrations/001_initial_schema.sql`

Run it once against the new project.

The migration creates:
- user profiles
- organizations (business workspaces)
- organization membership and roles
- row-level security policies
- a signup trigger that creates a private starter workspace for each new user

## 4. Configure authentication

In Supabase -> Authentication -> URL Configuration:
- Set Site URL to the deployed DueDesk Vercel URL.
- Add the Vercel URL to Redirect URLs.
- Add localhost URLs only if using local development.

Email confirmation can remain enabled. If enabled, users must confirm their email before they can sign in.

## 5. Verify the foundation

Create a test account. In the Supabase Table Editor, confirm that:
- one row appears in `profiles`
- one row appears in `organizations`
- one matching owner row appears in `organization_members`

Create a second test account and verify it receives a different organization. Do not use real customer invoice data for this test.

## Security notes

- Row-level security is enabled on all three tables.
- A signed-in user can only read their own profile and organizations where they are a member.
- Membership changes are intentionally blocked from direct browser writes.
- The service role key must never be shipped to the frontend.
- Invoice/customer tables and full application authorization are later phases.

## Current status

The repository contains the migration and client bootstrap. The Supabase project still has to be created and connected by the owner. Until those credentials are configured and the migration is applied, cloud authentication is not active.
