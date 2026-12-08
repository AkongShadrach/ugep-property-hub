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
