# The Secret Letter — Animated Birthday Invitation

**The Secret Letter** is a luxury, editorial-inspired animated digital birthday invitation template crafted by **DIGITORA**. It is designed to feel like a physical wax-sealed stationery letter that comes to life through realistic 3D envelope folding, handmade paper textures, refined serif typography, and subtle acoustic cues.

---

## Features

- **Scene 01 & 02 — 3D Wax-Sealed Envelope:** Layered burgundy envelope with independent 3D-folding top flap, embossed wax seal, subtle paper grain, and a coordinated GSAP opening sequence (plus a skip option and `prefers-reduced-motion` support).
- **Scene 03 — Printed Invitation Card:** Double antique-gold hairline borders, corner ornaments, and editorial typography (`Cormorant Garamond`, `Jost`, `Pinyon Script`).
- **Scene 04 — Moments & Memories:** Optional asymmetrical Polaroid scrapbook gallery with masking tape details, scroll-triggered rotations, and ink-reveal captions.
- **Scene 05 — Save the Date & Live Countdown:** Timezone-aware countdown with fine vertical dividers and celebration state when the date arrives.
- **Scene 06 — The Celebration:** Venue details, optional dress code and evening schedule, Google Maps directions, and one-click `.ics` calendar download.
- **Scene 07 — Reply Letter (RSVP):** Supports **WhatsApp RSVP** (default, zero backend required) and optional **Supabase Database RSVP**.
- **Scene 08 — Closing Letter:** Handwritten sign-off, native Web Share API (with clipboard fallback), and **Replay Invitation** reset.
- **Sound Design:** Drop-in support for custom MP3/WAV files in `public/audio/` with gentle Web Audio API fallback cues and a floating mute/unmute control.

---

## Local Installation

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

---

## Customizing for a New Customer

All personal details, copy, dates, venue info, section toggles, and asset paths live in one file:

1. **Edit `src/config/invitation.js`:**
   - `celebrant`: Name, age, `ageWords`, `monogram`, and `signature`.
   - `guest`: Optional `defaultName` and `?guest=Name` URL personalization toggle.
   - `event`: `dateISO` (include timezone offset, e.g., `+05:30`), `venueName`, `venueAddress`, `googleMapsUrl`, `dressCode`, and `schedule`.
   - `gallery`: Photo paths, captions, years, and rotations (or toggle via `sections.showGallery`).
   - `rsvp`: Choose `mode: 'whatsapp'` (set `whatsappNumber` with country code, no `+`) or `mode: 'database'`.
   - `sections`: Show/hide `showGallery`, `showCountdown`, `showSchedule`, `showDressCode`, `showRsvp`, `showBranding`.

2. **Replace Sample Images (`public/images/`):**
   - Replace `memory-01.svg` through `memory-04.svg` with your customer's photographs (`.jpg`, `.webp`, or `.png`) and update `gallery.photos` in `src/config/invitation.js`.
   - Replace `public/images/og-preview.png` (recommended `1200x630`) for custom WhatsApp link previews.
   - Update `public/favicon.svg` with the customer's monogram.

3. **Add Custom Audio (`public/audio/`):**
   - Optionally place `piano-ambient.mp3`, `wax-break.mp3`, `paper-rustle.mp3`, and `invitation-reveal.mp3` inside `public/audio/`.

4. **Update SEO Meta Tags (`index.html`):**
   - Update `<title>`, `og:title`, `og:description`, and `canonical` URL to match your deployed domain.
   - **Privacy Note:** `<meta name="robots" content="noindex, nofollow" />` is enabled by default to discourage search-engine indexing of personal invitations. Note that `noindex` is a search-engine directive only and is **not** a privacy or access-control mechanism.

---

## Optional Supabase Database RSVP Setup

By default, `rsvp.mode` is `'whatsapp'`, which requires no backend. To store RSVPs in Supabase:

1. Set `rsvp.mode: 'database'` in `src/config/invitation.js`.
2. Create an `rsvps` table in Supabase with columns:
   - `id` (uuid, primary key, default `gen_random_uuid()`)
   - `guest_name` (text, not null)
   - `attending` (boolean, not null)
   - `guest_count` (int4, default `1`)
   - `message` (text, nullable)
   - `created_at` (timestamptz, default `now()`)
3. Enable Row Level Security (RLS) and add an `INSERT` policy for `anon` (do not grant public `SELECT` unless you intend for guests to read other replies).
4. Copy `.env.example` to `.env` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.

---

## Deploying to Vercel

1. Push your repository to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com/).
3. Vercel automatically detects **Vite** (`npm run build`, output directory `dist`). `vercel.json` is included for clean SPA rewrites.
4. If using Database RSVP, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel Project Settings → Environment Variables.
5. Deploy!
"# Invitation" 
