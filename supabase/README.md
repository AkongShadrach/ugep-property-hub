# Supabase backend

Project: `ugep-property-hub`  
Region: `eu-west-1`  
Project ref: `bebxxculmjmoxywwjgum`

This is a dedicated Supabase project for Ugep Property Hub. It is separate from the VBYT and SUDF projects.

## Data model

| Table | Purpose |
| --- | --- |
| `profiles` | Staff identity, role and active status |
| `property_owners` | Private owner and landlord contact records |
| `properties` | Public-safe listing content, pricing and publication status |
| `property_private_details` | Exact address, coordinates and internal verification notes |
| `property_documents` | Private property document references and review status |
| `enquiries` | Customer enquiries and assignment |
| `inspections` | Agency-coordinated property viewings |
| `borehole_jobs` | Borehole service requests, costs, quotes and job progress |
| `transactions` | Completed or pending property/service transactions |
| `commissions` | Agreed commission rate and collection tracking |
| `expenses` | Operating expenses and receipt references |
| `audit_logs` | Staff activity records |

## Security model

- Row Level Security is enabled on all 12 application tables.
- Anonymous visitors can only read published property listings, and only the public-safe listing columns are granted to the `anon` database role.
- Owner records, exact addresses, GPS coordinates, documents, enquiries, inspections, jobs, transactions, commissions, expenses and audit logs are not available to anonymous visitors.
- Authenticated staff access is gated by an active row in `profiles`. A user without an active profile receives no staff access.
- Profiles are not self-editable through the client API. Staff roles must be provisioned by an administrator through a trusted administrative path.
- Audit logs are readable only by active administrators; active staff can append records.
- Never put a Supabase service-role or secret key in browser code, a `NEXT_PUBLIC_*` variable, or GitHub.

## Current database migrations

The following migrations have been applied to the Supabase project:

- `20261208203605_initial_agency_operations_schema`
- `20261208203623_tighten_public_listing_access`

These are recorded in the hosted project's migration history. Before making further schema changes, pull/synchronise the hosted migration history into the local Supabase CLI project and commit the generated migration files. Do not create replacement migration filenames by hand.

## Before enabling live submissions

1. Create the first administrator account and provision its `profiles` row through a trusted server-side/admin workflow.
2. Configure Supabase Auth and the Next.js server-side session integration.
3. Add private Storage buckets and narrowly scoped upload/download policies for owner documents and expense receipts.
4. Add a server-side enquiry submission endpoint with validation, spam protection and rate limiting. Do not grant anonymous direct insert access to internal CRM tables.
5. Replace all demo forms and sample listings only after the production data flow has been tested.
6. Add role-specific permissions for agents and field agents before inviting staff.

The public site and `/agency` workspace remain prototypes until authentication and server-side data access are implemented. Do not enter real customer or owner data in the prototype workspace.


## Next.js authentication integration

The feature branch now includes a cookie-based Supabase SSR setup:

- `lib/supabase/client.ts` — browser client.
- `lib/supabase/server.ts` — request-scoped server client.
- `proxy.ts` — refreshes and forwards verified auth cookies for `/agency` and `/login`.
- `/login` — email/password sign-in only; there is no public sign-up.
- `/agency` — server-side verified session plus active `profiles` row required.
- `app/agency/actions.ts` — server-side sign-out.

The app expects these environment variables in Vercel and local development:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

Use the project's publishable key, never a service-role or secret key in a `NEXT_PUBLIC_*` variable. The project URL and publishable key are available from the Supabase project's Connect/API Keys settings.

### First administrator provisioning

1. In Supabase Dashboard → Authentication → Users, create or invite the intended administrator account. Disable public sign-ups in Auth settings.
2. Copy the new Auth user's UUID.
3. In the SQL Editor, provision that exact user as the first administrator:

```sql
insert into public.profiles (id, full_name, role, is_active)
values ('AUTH_USER_UUID_HERE', 'Agency Administrator', 'admin', true)
on conflict (id) do update
set role = 'admin', is_active = true;
```

Replace the UUID and display name with the real administrator's values. Do not share passwords or service-role keys in chat, source control, or the browser. Keep administrator provisioning in the Supabase Dashboard/trusted server-side path.

4. In Supabase Auth URL Configuration, set the Site URL to the Vercel production URL and add the production and preview callback/redirect URLs used by the project.
5. Add the two environment variables to the Vercel project for Preview and Production, then redeploy.
6. Test sign-in, refresh, sign-out, and direct unauthenticated navigation to `/agency`.

The login page checks for an active profile after password authentication. The protected server page independently verifies the session with `getClaims()` and checks the active profile before rendering. RLS remains the final database access boundary.

### Current limitations

- Staff roles currently exist in the database as `admin`, `agent`, and `field_agent`, but the workspace navigation is not yet permission-tailored by role.
- Property, enquiry, inspection and borehole screens still display sample data. They have not yet been wired to production records.
- A dependency lockfile has not yet been generated. Run the package manager install and commit its lockfile before treating this branch as release-ready.
