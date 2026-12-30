# Agent backlog — SolidStack site

Ranked list of small tasks for the nightly agent, most valuable first.
Each night the agent takes the top unchecked item, finishes it, ticks it here in the same pull request, and adds anything new it finds in ranked position.

Until the cold emails start on 4 Jan 2027, these always rank first: the auto-repair demo on a phone, the booking flow, offer and price consistency, Impressum and privacy pages, page speed, broken links.

Last audit: 21 Dec 2026, against `main` at `ef82ca1`, tested at iPhone 13 width (390 px).

## Needs Vineet (the agent cannot do or check these)

- **Is `LEADS_WEBHOOK_URL` set on the live host?** Without it every audit request fails with "We could not save your request" (`app/api/leads/route.ts`). Send one test request from the live page and check that it arrives.
- **Calendly event length.** The page promises a "15-minute call" in four places, but the link in `lib/site.ts` is the Calendly event `.../30min`. Either the event really is 15 minutes (then nothing to do) or one of the two must change. Say which.
- **Impressum details:** full name or company name and legal form, postal address (no PO box), email, phone, VAT ID (USt-IdNr.) or the note that none applies, register court and number if registered.
- **Privacy policy and Terms:** the final texts, ideally checked by a lawyer. The agent can prepare the structure and the list of services the code actually uses (see items 6 to 8), but cannot write the legal content.
- **Analytics decision** (item 15): the site currently measures nothing. Choose a tool, or say "none".
- **Phone number:** the header and hero phone line only appear if `NEXT_PUBLIC_PHONE_E164` is set on the host. Confirm whether it should be.

## Ranked tasks

### Before 4 Jan 2027

- [x] 1. **Booking confirmation is off-screen on a phone.** (Done 23 Dec 2026.) After "Confirm booking" the long form is replaced by a short "You're booked" card, but the page stays scrolled where the button was, so the visitor sees the opening hours and footer instead of the confirmation. Scroll the card into view and move focus to it. Affects all three demos (`components/demo/booking.tsx`). — This is the moment the demo is supposed to impress; on a phone it looks like nothing happened.
- [x] 2. **Form fields zoom the page on iPhone.** (Done 25 Dec 2026; also the receptionist chat field and the demo settings page, which had the same 15.2 px text.) Inputs in the booking form and the audit form use 15.2 px text; iOS Safari zooms in on any field under 16 px and does not zoom back out. Set fields to 16 px (`components/demo/booking.tsx`, `components/ui/input.tsx`). — Stops the page jumping sideways while a shop owner types.
- [x] 3. **Technician picker text is cut off on a phone.** (Done 28 Dec 2026: one option per row below 640 px, and labels wrap instead of being cut at any width; applies to all three demos.) In step 2 of the auto booking the buttons read "Any tec…" / "Earliest ti…" / "Owner, …" at 390 px. Let the labels wrap or use one column on narrow screens. — The first choice in the flow should be readable.
- [x] 4. **Sticky "Book online / Call" bar covers the booking form.** (Done 30 Dec 2026: on a phone the bar slides away while the booking section is on screen and comes back above and below it; all three demos.) On the demos the bar stays fixed over the form while the visitor is already booking. Hide it while `#book` is on screen, the same way the homepage bar steps aside for the audit form (`components/demo/shared.tsx`). — Gives the form back 73 px of a small screen and removes a button that points to where you already are.
- [ ] 5. **"15-minute call" versus the 30-minute Calendly link.** Make the wording and the link agree once Vineet has answered (see above). Do not change the offer. — Offer consistency; a visitor who clicks sees "30 min".
- [ ] 6. **Impressum page structure.** Replace the single placeholder block with the real section layout (provider, contact, VAT ID, register entry, person responsible for content), each field a clearly marked placeholder until Vineet supplies it. — Legally required for a German operator and linked from every page footer; today the live link shows only "[PLACEHOLDER]".
- [ ] 7. **Privacy policy structure.** Lay out the sections and list what the code really does, with marked placeholders for the legal text: audit form (name, business, phone, email, IP address, browser, consent wording, sent to the leads webhook), Calendly embed, Retell voice call (microphone audio), optional reCAPTCHA, hosting, theme choice and demo data kept in the browser's local storage. — Required under GDPR, and the audit form links to this page right beside the consent boxes.
- [ ] 8. **Calendly loads without a click.** The Calendly iframe loads by itself once the visitor scrolls near it, with Calendly's own cookie banner switched off (`hide_gdpr_banner=1`). Show a "Show the booking calendar" button and load the iframe only after a tap. — Third-party content should not load before the visitor chooses it, and it also saves a heavy download on phones.
- [ ] 9. **Homepage downloads three hero photos, shows one.** All three theme backgrounds (`/landing/*.jpg`, about 420 KB as unoptimised JPEG) load on every visit although only the active theme is visible; images are about 760 KB of the 980 KB homepage. Load only the active theme's photo and serve it smaller on phones. — Page speed on mobile data for people arriving from an email.
- [ ] 10. **Unknown demo addresses answer "200 OK".** `/demo/anything` shows a not-found message but with a success status. Return a real 404 for slugs that are not salon, auto or dental (read the Next.js guide on `dynamicParams` with Cache Components first). — A mistyped or outdated link should be a clean 404.
- [ ] 11. **Add a branded 404 page** (`app/not-found.tsx`) with the logo and a link back to the homepage and the demos. — Today a wrong link lands on the bare framework page with no way forward.
- [ ] 12. **Terms page structure**, with marked placeholders, consistent with the offer on the homepage (website one-time payment, receptionist 3-month minimum then month-to-month). No new terms invented. — Linked from the footer; currently only a placeholder.

### After that

- [ ] 13. **Small tap targets.** Colour-theme buttons are 32 px, the consent checkboxes 24 px, and the "Call the AI receptionist" text button in the booking form is 22 px high; the settings page has 33 buttons at 24 px. Bring them to at least 44 px of tappable area. — Easier to hit with a thumb; accessibility basics.
- [ ] 14. **Demo pages share the homepage's canonical and social-preview address.** `/demo/*` pages inherit `canonical: "/"` and `og:url` from the root layout. Give each its own. — Correct previews when someone shares a demo link.
- [ ] 15. **No way to measure results.** There is no analytics of any kind, so visits and clicks from the email campaign are invisible; only completed audit forms are recorded (via the webhook). Add the tool Vineet chooses, with consent handling if it needs it. — Without this there is no way to tell whether the campaign works. Needs a decision first.
- [ ] 16. **Add `robots.txt` and `sitemap.xml`** (`app/robots.ts`, `app/sitemap.ts`), listing only the homepage for now. — Both return 404 today; basic SEO.
- [ ] 17. **No tests and no checks on pull requests.** Add a `typecheck` script, an end-to-end test for the auto demo booking flow at phone width, a test for `/api/leads` (validation, honeypot, consent, missing webhook), and a GitHub Actions workflow that runs lint, typecheck, build and tests. Needs Playwright as a dev dependency. — Every pull request is currently unchecked; these two flows are the ones that must not break.
- [ ] 18. **Thank-you message after the audit form mentions a call but has no link.** "Pick a time for a 15-minute call" should link to the calendar beside it. — Small, but it is the one moment the visitor is ready to act.
- [ ] 19. **Audit form has no spam limit beyond the hidden field.** Add a simple per-address rate limit in `app/api/leads/route.ts` without a new service. — Keeps the leads sheet clean once the address is public.
- [ ] 20. **Build depends on reaching Google Fonts.** `next build` fails where `fonts.googleapis.com` is blocked (it does in the agent's own environment). Consider bundling the fonts with `next/font/local`. (Until then the agent builds with `NEXT_FONT_GOOGLE_MOCKED_RESPONSES` pointing at a stand-in font kept outside the repository; the font file has to be served from a local `http://127.0.0.1` address, a file path does not work with this Next.js version.) — More reliable builds; visitors are not affected either way, the fonts are already served from the site itself.
- [ ] 21. **Developer-tool security warnings.** `npm audit` reports 8 findings (1 critical in `cross-spawn`, the rest `minimatch` via the lint packages). All are build-time tooling, none ships to visitors. Run `npm audit fix` and re-run all checks. — Housekeeping.
- [ ] 22. **README is one line.** Add how to run the site, the environment variables, and how leads reach the Google Sheet. — Helps the next person, or the next agent.

## Checked and fine on 21 Dec 2026

- Lint and typecheck pass. The build passes (with stand-in font files, because Google Fonts is blocked in the agent's environment).
- No sideways scrolling at 390 px on the homepage, the three demos, the settings page or the legal pages. No browser console errors.
- Auto demo booking works end to end on a phone: "First available", the "What's wrong with it?" shortcuts, validation messages, confirmation, and the booking appearing in the settings page.
- All internal links resolve. One `h1` per page, every image has alt text, a skip link is present.
- Offer is consistent across the homepage hero, posters, pricing cards, FAQ and structured data: website $300 one-time, AI receptionist $89.99 per month (3-month minimum, then month-to-month), custom projects up to $25,000, live in 7 days.
- Every demo carries the bar "Demo site by SolidStack. … is a made-up business."
- Title, description, Open Graph image and Twitter card are set on the homepage; legal and demo pages are marked `noindex`.

Not checked: the live site at solidstack.tech could not be reached from the agent's environment, so everything above describes the code on `main`, not what is deployed.
