# SmartNet Choice

Single-page app (Vite + React + TanStack Router, client-side rendering only). Run it with `npm run dev`; test with `npx vitest run`.

Keep the public site's shared shell and editable business contact details (phone number) in `src/components/site`; keep one content route per URL in `src/routes` so navigation, branding, and page-specific metadata stay consistent.

The site is call-first: there are no enquiry forms. Every customer action is a `tel:` link built from `COMPANY.phoneHref`.

Keep the primary navigation to Home, About, Internet, Cable TV, and Contact; place company-approach content in About and FAQs in Contact, leaving privacy and terms as footer-only pages so the main journey stays concise.
