# RUSH ATHLETICS

RUSH ATHLETICS is a fitness brand website built with React, TypeScript and Vite.

## Development

Install dependencies and start the local development server:

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run lint
npm run build
```

## Application structure

- `src/components/Navbar.tsx` — site navigation
- `src/components/Hero.tsx` — brand introduction and primary actions
- `src/components/Programs.tsx` — training programme selection
- `src/components/Membership.tsx` — membership comparison
- `src/components/Difference.tsx` — reasons to train with RUSH
- `src/components/Testimonials.tsx` — member stories
- `src/components/Contact.tsx` — membership and programme enquiries

The homepage is organised around programme discovery, membership comparison and enquiry. Programme and plan selections are carried into the enquiry form.

## Business content to confirm before publishing

The following values are currently maintained in the frontend source and should be confirmed by the business owner:

- Membership prices and included benefits.
- The enquiry email address.
- Member names, quotes and image permissions.
- Gym location, opening hours and contact channels.

The enquiry form opens a pre-filled email draft. It does not submit the enquiry to a server; the visitor must send the email from their email application.

## Deployment

Deployment and hosting configuration are intentionally outside the scope of the UI redesign. Review and merge changes through the normal repository workflow before publishing.
