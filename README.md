# Ugep Property Hub — Beta Prototype

A presentation-ready Next.js prototype for a proposed Ugep-based property marketplace and borehole services agency.

## What is included

- Responsive public-facing agency website
- Sample property marketplace with category and keyword filters
- Property detail modal and save/favourite interaction
- Property submission form (demo interaction only)
- General customer enquiry form (demo interaction only)
- Borehole service request form (demo interaction only)
- Administrative dashboard preview with sample operational data
- Mobile navigation and responsive layouts

## Important prototype limitations

This is a **front-end presentation prototype**, not a production marketplace.

- Property listings and dashboard metrics are fictional demonstration data.
- Forms show local demo confirmations and do not transmit or store submissions.
- There is no user authentication or role-based access control.
- There is no Supabase database or file storage connected.
- There is no payment integration or real payment processing.
- Property title, ownership, boundaries, prices and availability are not verified.
- The sample contact details are placeholders.
- The temporary name "Ugep Property Hub" is not a registered or approved company name.

Do not use the prototype to collect real customer personal information or accept payments.

## Run locally

Requirements: Node.js 20.9+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Import this repository into Vercel as a new, separate project.
2. Keep the framework as Next.js and the root directory as `./`.
3. Deploy. No environment variables are required for this demo.

## Recommended next production milestones

1. Agree on the final company and brand identity.
2. Create a separate Supabase project for this business.
3. Implement authentication and roles: platform owner/admin, operations partner, listing agent and customer.
4. Add database-backed property submissions, review, approval and status management.
5. Add secure image uploads and property document handling.
6. Add enquiry, inspection and borehole service workflows.
7. Implement secure payment processing only after commercial terms and compliance are settled.
8. Add audit logs, privacy controls, terms, and operational reporting.
9. Verify relevant property agency and borehole-sector regulatory requirements before launch.

## Project structure

```text
ugep-property-hub/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
└── tsconfig.json
```
