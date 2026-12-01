# Boyne Waste Services website

Static site, no build step needed on the server. Upload the whole folder to the web root of boynewaste.ie.

## Pages
- index.html (home)
- services.html (all services)
- drain-cleaning.html, septic-tank-cleaning.html, grease-trap-interceptor-cleaning.html, cctv-surveying.html, industrial-sludge-removal.html, bulk-haulage.html, sump-tank-cleaning.html
- fleet.html, about.html, safety-environment.html, contact.html
- 404.html, sitemap.xml, robots.txt

## Before going live
1. Logo: the BOYNE wordmark and river mark are placeholders built in code. Swap in the official logo if one exists (header and footer, plus assets/img/favicon.svg).
2. Contact form: currently opens the visitor's email app with the request filled in, addressed to info@boynewaste.ie. To receive submissions directly, connect it to a form service (Formspree, Netlify Forms, Basin) or a small PHP mailer.
3. Confirm with the client:
   - "Over 20 years" experience (old site said 15 years in 2017).
   - Disposal partners: College Proteins (Nobber) for grease, RILTA Environmental (Rathcoole) for interceptor waste.
   - Fleet figures: 35,000+ gal tanker capacity, 3 jet-vac trucks with 12,000+ gal.
   - Whether to show opening hours and the waste collection permit number in the footer.
4. Photos: tanker.webp, safety.webp, drain-jetting.webp, cctv.webp, septic.webp and treatment.webp are licensed stock images from the old site. Replace with real job photos when available.
5. Fonts are self hosted (assets/fonts), so no Google Fonts requests are made (GDPR friendly).
