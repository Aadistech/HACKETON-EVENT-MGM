# College Hackathon Website & Event Portal

A cyberpunk/futuristic, responsive college hackathon portal built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Central Configuration

All event data is controlled from a single file:

`src/config/eventConfig.js`

Update that file to customize:

- `GOOGLE_FORM_URL` — Single centralized Google Form URL used by all Register buttons.
- `identity` — Event name, year, edition, tagline, college name, committee, location, logo URL.
- `dates` — Live countdown ISO timestamps (`eventStartISO`, `eventEndISO`), date range, venue, mode.
- `about` — Event overview, objectives, participation details, and animated statistic cards.
- `problemStatements` — Unlimited expandable tracks with category filters and detail modals.
- `schedule` — Milestones, dates, times, phases, and status badges (`Upcoming`, `Ongoing`, `Completed`).
- `prizes` — Podium cards, special awards, goodies, certificates, and sponsor perks.
- `rules` — Numbered collapsible guidelines covering eligibility through code of conduct.
- `downloads` — Brochure PDF URL and PPT Template URL.
- `sponsors` — Tiered sponsor logos/slots.
- `gallery` — Previous edition photos/captions with lightbox preview.
- `faq` — Expandable FAQ items.
- `contact` — Organizers, faculty/student coordinators, email, phone, and social links.

> While placeholder URLs (`ADD_GOOGLE_FORM_LINK_HERE`, `ADD_BROCHURE_PDF_URL_HERE`, etc.) are active, clicking those buttons opens an informative configuration modal instead of navigating to a broken link or submitting a fake form.
