# The Little Storybook — Interactive First Birthday Invitation

**The Little Storybook** is a handcrafted, interactive digital picture-book invitation template built for **DIGITORA** using React, TypeScript, Vite, Tailwind CSS, and GSAP.

---

## Local Installation

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

---

## Customization (`src/config/invitation.ts`)

Edit `src/config/invitation.ts` to customize the entire invitation for a new family:

- **`celebrant`**: Baby's name, age, birth date, family name, and parents' names.
- **`cover`**: Storybook cover headings and opening prompt.
- **`chapters`**: Story text, 12-month milestone timeline toggle, Polaroid photo paths/captions, and wish message.
- **`event`**: ISO date with timezone offset, venue name, full address, Google Maps URL, dress code, and celebration schedule.
- **`rsvp`**: Choose `mode: 'whatsapp'` (default, zero backend) or `mode: 'database'` (Supabase REST API).
- **`visibility`**: Toggle individual chapters, countdown, dress code, schedule, or closing sequence.
- **`audio`**: Paths for optional MP3/WAV files in `public/assets/audio/` (with synthesized music-box fallback).

### Replacing Sample Assets

- Replace the clearly labeled sample SVG placeholders in `public/assets/photos/` with real photographs (`.jpg`, `.webp`, or `.png`) and update their paths in `src/config/invitation.ts`.
- Add a `1200x630` Open Graph preview image at `public/assets/illustrations/og-preview.png` for WhatsApp link previews.
- Optionally add custom audio files in `public/assets/audio/`.

---

## Privacy Note

`<meta name="robots" content="noindex, nofollow" />` is enabled by default in `index.html` to discourage search-engine indexing. Note that `noindex` does **not** make photographs or invitation pages private—anyone with the URL can view them unless you add access protection (such as Vercel Password Protection or a custom passcode gate).

---

## Deploying to Vercel

1. Push the repository to GitHub (or run `npx vercel --prod` from the project root).
2. `vercel.json` is preconfigured for Vite (`npm run build`, output directory `dist`).
3. If using `rsvp.mode = 'database'`, set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel Environment Variables.
