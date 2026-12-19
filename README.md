# Akhada The Gym: website (gym demo template)

A fast, mobile-first gym website built with **Next.js 16 (App Router, static export) + React 19 + TypeScript + Tailwind CSS v4 + Framer Motion + lucide-react**.

It is a re-brandable template: **every piece of business content lives in one file, `src/content/site.ts`.** To make a site for a new gym, edit only that file.

---

## 1. Run it

```bash
npm install
npm run dev        # http://localhost:3000 (live reload)
npm run build      # static site written to /out
```

To preview the production build locally, serve `/out` with any static server, for example `npx serve out`.

`npm run build` also runs `scripts/flatten-segments.mjs`. It works around a Next 16 static-export quirk so link prefetching doesn't 404 on plain static hosts. Leave it in place.

Requires Node 20+.

## 2. Edit the content: `src/content/site.ts`

| Section in `site.ts` | What it controls |
|---|---|
| `brand` | Gym name, two-tone logo text, city |
| `theme` | Brand colours (see section 3) |
| `seo` | Page title, meta description, keywords, live domain, share image |
| `contact` | Phone, WhatsApp number, email, address, Google Map embed and link, socials |
| `rating` | Star rating and count shown in the hero and reviews |
| `hours`, `ladiesBatch` | Opening hours (also feed Google's structured data) |
| `hero` | Headline lines, sub-line, background video and poster |
| `offer` | Offer banner and countdown (see section 4) |
| `stats`, `marquee` | Counting numbers, scrolling words |
| `programs`, `plans`, `planComparison`, `ptAddon`, `faqs` | Programs grid, prices, comparison table, PT add-on, FAQs |
| `transformations`, `trainers`, `classes`, `timetable` | Success stories, coaches, class cards, weekly schedule |
| `facilities`, `reviews`, `gallery` | Icon grid, review cards, photo gallery |
| `trialForm`, `finalCta` | Free-trial form labels and options |
| `pages` | Inner page heroes and their SEO titles and descriptions |
| `ui` | Small interface text and pre-filled WhatsApp message templates |

Lines marked `// DEMO` are placeholders. **Replace them with the client's real details before going live.** That includes the phone and WhatsApp number, domain, email, socials, trainer names and photos, reviews, transformations, and prices.

**Images:** paste any Unsplash or Pexels URL; the site resizes it through their CDN. To use the gym's own photos, put them in `public/media/` and reference them as `/media/photo.jpg`.

**Hero video:** `public/media/hero.mp4` (≈600 KB, 960px, muted, no audio track) plus `hero-poster.jpg`. Keep any replacement under about 1.5 MB for mobile speed.

**Icons:** programs, facilities and classes use icon keys such as `"dumbbell"` or `"flame"`. The available keys are listed in the `IconName` type at the top of `site.ts`.

## 3. Change the colours

```ts
theme: {
  brand: "#F4A62A",     // saffron gold: buttons, highlights
  accent: "#E8573A",    // clay red: offer badge, secondary highlights
  brandText: "#0A0A0B", // text ON brand buttons: dark for light colours, "#FFFFFF" for dark ones
  ...
}
```

Changing `brand` and `accent` re-themes the whole site. `--brand-dark` is derived automatically.

## 4. Offer banner and countdown

```ts
offer: {
  enabled: true,
  label: "New Year Offer",
  headline: "25% off annual membership",
  endsAt: "2027-01-15T23:59:59+05:30", // IST
  ...
}
```

The banner **hides itself automatically** once `endsAt` has passed. Set `enabled: false` to hide it immediately.

## 5. Deploy

**Vercel:** push to GitHub, then import the repo at vercel.com. No settings are needed; Vercel detects Next.js.

**Netlify:** set the build command to `npm run build` and the publish directory to `out`. You can also run `npm run build` locally and drag-and-drop the `out` folder into Netlify.

**Any shared host (cPanel, Hostinger, etc.):** upload the contents of `out/` to `public_html`.

After deploying, set `seo.domain` to the real URL and rebuild, so canonical links, Open Graph tags and the JSON-LD schema point to the right place.

## 6. What's included

- Pages: Home, Plans (comparison table, PT add-on, FAQ with FAQ schema), Classes (full week and class cards), Trainers (bios), Transformations (filterable), Contact (trial form and map), and a styled 404 page.
- Always on: transparent-to-solid header, slide-in mobile menu, floating WhatsApp button, sticky mobile Call / Free Trial bar.
- Interactive pieces: live offer countdown, counting stats, plans with a personal-trainer price toggle, "Join Now" buttons that open WhatsApp with the plan pre-filled, BMI calculator with gauge (Asian-Indian cut-offs), timetable tabs (opens on today), gallery lightbox, and a free-trial form that opens WhatsApp with every field filled in.
- SEO: per-page title and description, Open Graph and Twitter tags, `ExerciseGym` (LocalBusiness) JSON-LD built from `site.ts`, and a canonical URL on every page.
- Accessibility: semantic landmarks, skip link, visible focus rings, keyboard-operable tabs, accordion and lightbox, alt text, and support for `prefers-reduced-motion` (animations, marquee and hero video all respect it).

## 7. Project map

```
src/
  content/site.ts        ← ALL business content (edit this)
  app/                   ← routes: page.tsx, plans/, classes/, trainers/, transformations/, contact/, not-found.tsx
  components/layout/     ← Header, Footer, Logo, floating WhatsApp, mobile bar
  components/sections/   ← every page section
  components/ui/         ← Reveal (motion), Img, Icon, SectionHeading
  lib/                   ← helpers (WhatsApp links, ₹ formatting, image URLs), SEO
public/media/            ← hero video and poster
```

---
Demo website designed by AN Web Agency.
