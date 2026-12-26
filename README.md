# Sparsh
React JS website for four men's wellness centres. Node 22+.

Run `npm ci`, `npm test`, `npm run dev`. Production: `npm run build` outputs dist. Deploy project root to Vercel with output directory dist and Node functions in api/. Static hosting alone cannot send email.

Set SITE_URL to the production HTTPS origin before building for canonical URLs and sitemap. Configure RESEND_API_KEY, MAIL_FROM (verified sender), BOOKING_EMAIL in server environment only. Redeploy and test delivery. No automatic slot reservation. Configure rate limits at hosting edge before launch.

Edit src/data for services and locations. Confirm phone numbers, exact map pins, prices and hours with owner. Generated photos are illustrative. Publish client quotes only with permission.


## Editing guide
- src/App.jsx assembles routes, menus, booking modal and mobile dock.
- src/pages/Centres.jsx contains maps and filters. Set pin in src/data/catalog.js to a verified address or coordinates.
- src/pages/Explore.jsx contains the treatment cards, gallery, FAQs and recommendation tool.
- src/components/Request.jsx handles booking, feedback and contact. api/request.js validates and emails the shared inbox.
- src/styles/site.css and editorial.css control colors, spacing, motion and responsive layouts.
- public/images contains generated illustrative WebP assets. public/logo.svg is the original lotus.
- build.js generates full HTML per URL, structured data, social previews and robots.txt. Without SITE_URL or VERCEL_PROJECT_PRODUCTION_URL, domain-dependent tags and sitemap are skipped.
- For local email tests set environment variables in your shell or run node --env-file=.env dev.js. Never commit .env.
- Rerun build after editing CSS or public assets. Use npm run dev and refresh the browser after changes.
