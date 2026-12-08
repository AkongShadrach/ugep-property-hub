# Ugep Property Hub — Beta Prototype

A presentation-ready Next.js prototype for a proposed Ugep-based property marketplace and borehole services agency.

## What is included

- Responsive public-facing agency website
- Agency-managed sample property listings with category and keyword filters
- Property detail modal with a contextual enquiry path
- Private property submission enquiry form (demo interaction only)
- General customer enquiry form (demo interaction only)
- Borehole service request form (demo interaction only)
- Responsive desktop and mobile navigation
- Responsive layouts for phones, tablets and desktop

## Important prototype limitations

This is a **front-end presentation prototype**, not a production marketplace.

- Property listings and dashboard metrics are fictional demonstration data.
- Forms show local demo confirmations and do not transmit or store submissions.
- There is no user authentication or role-based access control.
- There is no Supabase database or file storage connected.
- There is no payment integration or real payment processing.
- Property title, ownership, boundaries, prices and availability are not verified.
- The prototype intentionally does not publish owner names, owner phone numbers, precise property addresses or GPS coordinates.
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

1. Complete and review the public-facing website and its mobile experience.
2. Create a separate Supabase project for this business after the prototype is approved.
3. Implement private authentication and roles for agency administrators and operations staff.
4. Add database-backed property submissions, review, approval and listing status management.
5. Add secure image uploads and private property-document handling.
6. Build agency-controlled enquiries, scheduled inspections, attendance records and follow-up workflows.
7. Build borehole service request, site assessment and job tracking workflows.
8. Add audit logs, privacy controls, terms and operational reporting.
9. Review applicable property agency and borehole-sector requirements before public launch.
10. Implement payment processing only after commercial terms, fees and compliance are settled.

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
