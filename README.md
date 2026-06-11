# Apex AI Worx — Marketing Site

**Domain:** www.apexaiworx.com
**Contact:** tony@apexaiworx.com

---

## Files Included

| File | Purpose |
|---|---|
| `index.html` | Full marketing site (single-page) |
| `styles.css` | All styles — dark premium theme |
| `main.js` | Nav, forms, scroll animations |
| `logo.svg` | Vector logo for use anywhere |
| `README.md` | This file |

---

## Sections

1. **Nav** — Sticky, blur backdrop, mobile hamburger menu
2. **Hero** — Animated AI orb with pulsing rings + floating "live call" cards
3. **Proof Bar** — Industry trust line
4. **Features** — 6-card asymmetric grid
5. **How It Works** — 4-step connected timeline
6. **Testimonials** — 3-card grid with featured center card
7. **Pricing** — 3-tier (Starter $297 / Pro $697 / Enterprise Custom)
8. **Demo Booking Form** — Collects name, business, email, phone, industry
9. **Contact Form** — Simple email contact
10. **Footer** — Links, legal placeholders

---

## Deployment Options

### Option A — Netlify (Easiest, Free)
1. Go to https://netlify.com → "Add new site" → "Deploy manually"
2. Drag the folder containing these 4 files into the Netlify drop zone
3. Set your custom domain to `www.apexaiworx.com` in Site Settings → Domain Management
4. Netlify handles HTTPS automatically

### Option B — GitHub Pages
1. Create a GitHub repo named `apexaiworx`
2. Push these files to the `main` branch (index.html at root)
3. Go to Settings → Pages → Branch: main → Save
4. Point your DNS CNAME to `yourusername.github.io`

### Option C — Any Web Host (GoDaddy, Bluehost, Namecheap)
1. Upload all 4 files via FTP / File Manager to `public_html/`
2. `index.html` must be at the root

---

## Form Handling (Important)

> ⚠️ The forms currently use `mailto:` links, which open the user's email client.
> This is a no-backend fallback. For a production contact form:

**Recommended: Formspree (free tier available)**
1. Sign up at https://formspree.io
2. Create a form → get your endpoint URL (looks like `https://formspree.io/f/XXXXXXXX`)
3. In `index.html`, add `action="https://formspree.io/f/XXXXXXXX" method="POST"` to both `<form>` tags
4. In `main.js`, remove the `e.preventDefault()` blocks (or replace with fetch API)

**Alternative: Netlify Forms**
- Add `netlify` attribute to `<form>` tags if hosting on Netlify — zero config needed.

---

## Customization Checklist

- [ ] Replace pricing numbers with your real pricing (search `$297`, `$697`)
- [ ] Update testimonials with real client quotes when available (marked with `⚠️ Placeholder`)
- [ ] Add a real Calendly embed for demo booking (replace the form or add a link)
- [ ] Update integration logos with your actual integrations
- [ ] Add Google Analytics or Plausible tracking snippet before `</head>`
- [ ] Add a real favicon (`<link rel="icon" href="favicon.ico">`)
- [ ] Create Privacy Policy and Terms of Service pages (linked in footer)
- [ ] Set up a form backend (see above)

---

## Brand Tokens

| Token | Value | Use |
|---|---|---|
| Background | `#0A0A0F` | Page bg |
| Surface | `#111120` | Section bg |
| Surface 2 | `#1A1A2E` | Cards |
| Blue Accent | `#4F8EF7` | CTAs, links, highlights |
| Violet | `#A78BFA` | Secondary accents |
| Text | `#E2E8F0` | Body copy |
| Text Muted | `#64748B` | Labels, captions |
| Display Font | Syne (800) | Headlines |
| Body Font | Inter (400/500/600) | Everything else |

---

## Notes & Caveats

- **Pricing** listed is placeholder — verify your actual pricing structure before launch.
- **Testimonials** are fictional placeholders — replace with real client quotes before publishing.
- **Integration logos** (HubSpot, Salesforce, etc.) are text placeholders — confirm actual integrations before listing.
- **AI capabilities** described (response times, uptime, etc.) should be verified against your actual product specs.
- For ADA/WCAG compliance, consider adding `aria-label` attributes to all icon buttons and ensuring color contrast meets AA standards.
- Site is responsive down to 375px mobile width.

---

*Built for Apex AI Worx · apexaiworx.com · tony@apexaiworx.com*
