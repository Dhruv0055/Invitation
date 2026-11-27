Optional Audio Assets Directory
==============================

Place your custom MP3 or WAV files here using these exact filenames (or update the paths in `src/config/invitation.js`):

- `piano-ambient.mp3` — Soft instrumental piano background loop
- `wax-break.mp3` — Subtle wax-seal breaking sound effect
- `paper-rustle.mp3` — Gentle paper folding/sliding sound effect
- `invitation-reveal.mp3` — Soft chime or chord when the invitation expands

If these files are omitted, The Secret Letter automatically falls back to subtle synthesized Web Audio cues (configurable via `audio.useSynthesizedFallback` in `src/config/invitation.js`) and never throws errors.
