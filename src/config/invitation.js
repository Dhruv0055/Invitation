/**
 * THE SECRET LETTER — Centralized Customer Configuration
 * ---------------------------------------------------------------------------
 * Customize the entire birthday invitation by editing this single file and
 * replacing assets in `public/images/` and `public/audio/`.
 */

export const invitationConfig = {
  celebrant: {
    name: 'Kiara',
    age: 21,
    ageWords: 'TURNING TWENTY ONE',
    monogram: 'K',
    signature: 'Kiara',
  },

  guest: {
    /**
     * Optional default guest name. When `allowUrlParam` is true, visiting
     * `?guest=Aarav` will automatically personalize the invitation.
     */
    defaultName: '',
    allowUrlParam: true,
  },

  envelope: {
    eyebrow: 'A PERSONAL INVITATION',
    headingLine1: 'A little something',
    headingLine2: 'for you.',
    sealedLabel: 'Sealed with love.',
    openPrompt: 'TOUCH THE SEAL TO OPEN',
    skipLabel: 'Skip animation',
  },

  invitation: {
    eyebrow: 'PLEASE JOIN US FOR',
    subtitle: 'A celebration of',
    tagline: 'Another year, another beautiful chapter.',
    message:
      'Some moments are meant to be celebrated together, and this is one of them.',
    scrollCue: 'Discover the celebration',
  },

  event: {
    /**
     * ISO 8601 date string with timezone offset for accurate countdowns and
     * calendar exports across all guest timezones.
     */
    dateISO: '2026-12-20T19:00:00+05:30',
    timezone: 'Asia/Kolkata',
    durationHours: 4,
    dayOfWeek: 'SUNDAY',
    dayNumber: '20',
    monthYear: 'DECEMBER 2026',
    timeLabel: '7:00 PM ONWARDS',
    countdownHeading: 'Save the Date',
    countdownEndedMessage: 'The celebration has begun.',
    celebrationHeading: "Where we'll celebrate",
    venueName: 'The Conservatory at Rosewater House',
    venueAddress: '42 Heritage Lane, Colaba, Mumbai 400001',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Colaba+Mumbai+400001',
    dressCode: 'A touch of elegance.',
    schedule: [
      { time: '7:00 PM', title: 'Champagne & Welcomes' },
      { time: '8:30 PM', title: 'Candlelit Dinner' },
      { time: '10:00 PM', title: 'Toasts & Dancing' },
    ],
  },

  gallery: {
    heading: 'Little moments, beautiful memories.',
    photos: [
      {
        id: 'memory-1',
        src: '/images/memory-01.svg',
        alt: 'Early childhood birthday portrait',
        caption: 'Where it all began.',
        year: '2005',
        rotation: -3.2,
      },
      {
        id: 'memory-2',
        src: '/images/memory-02.svg',
        alt: 'Sunlit afternoon candid photograph',
        caption: 'Growing up, glowing up.',
        year: '2016',
        rotation: 2.6,
      },
      {
        id: 'memory-3',
        src: '/images/memory-03.svg',
        alt: 'Golden hour laughter with friends',
        caption: 'A collection of happy little things.',
        year: '2022',
        rotation: -2.1,
      },
      {
        id: 'memory-4',
        src: '/images/memory-04.svg',
        alt: 'Evening portrait on twenty-first year',
        caption: 'Here is to twenty-one.',
        year: '2026',
        rotation: 3.1,
      },
    ],
  },

  warmNote: {
    eyebrow: 'WITH WARMTH & JOY',
    heading: 'You are warmly invited.',
    body:
      "Every chapter worth remembering is made brighter by the people who walk through it with us. Come raise a glass, share in the laughter, and celebrate an evening filled with warmth, music, and unforgettable company.",
    closingWhisper: 'Your presence is the finest gift of all.',
  },

  rsvp: {
    /**
     * Supported modes:
     * - "whatsapp": Opens a prefilled WhatsApp message to `whatsappNumber` (no backend required).
     * - "database": Submits to Supabase REST API using VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.
     */
    mode: 'whatsapp',
    heading: 'Will you join us?',
    supportingMessage:
      'Your presence would make this celebration even more special.',
    attendingLabel: 'Happily attending.',
    decliningLabel: 'Regretfully declining.',
    submitLabel: 'Send my reply',
    whatsappNumber: '919876543210',
    whatsappNotice:
      'Your reply has been prepared. Please tap Send inside WhatsApp to deliver it to the host.',
    supabaseTable: 'rsvps',
  },

  closing: {
    message:
      "Some celebrations are special,\nbut they're even more beautiful\nwhen shared with the people we love.",
    closingLine: "Can't wait to celebrate with you.",
    signOff: 'With love,',
    shareLabel: 'Share Invitation',
    replayLabel: 'Replay Invitation',
  },

  branding: {
    text: 'Crafted by DIGITORA',
  },

  audio: {
    enabled: true,
    /**
     * Drop your own MP3/WAV files in `public/audio/` using these paths.
     * If files are missing or fail to load, the site gracefully falls back to
     * subtle synthesized acoustic cues (when `useSynthesizedFallback` is true)
     * or runs silently without errors.
     */
    musicSrc: '/audio/piano-ambient.mp3',
    paperRustleSrc: '/audio/paper-rustle.mp3',
    waxBreakSrc: '/audio/wax-break.mp3',
    revealSrc: '/audio/invitation-reveal.mp3',
    useSynthesizedFallback: true,
  },

  theme: {
    colors: {
      ivory: '#F5EFE6',
      burgundy: '#721F32',
      gold: '#B49665',
      mutedRose: '#C99898',
      espresso: '#302720',
      deepBurgundy: '#501424',
    },
    fonts: {
      serif: "'Cormorant Garamond', Georgia, serif",
      sans: "'Jost', -apple-system, BlinkMacSystemFont, sans-serif",
      script: "'Pinyon Script', cursive",
    },
  },

  sections: {
    showGallery: true,
    showCountdown: true,
    showSchedule: true,
    showDressCode: true,
    showRsvp: true,
    showBranding: true,
  },

  animations: {
    enableConfetti: true,
    respectReducedMotion: true,
  },

  seo: {
    title: "The Secret Letter — Kiara's 21st Birthday Invitation",
    description:
      'A personal invitation to celebrate Kiara turning twenty-one on Sunday, 20 December 2026.',
    canonicalUrl: 'https://the-secret-letter.vercel.app',
    noindex: true,
  },
};

export default invitationConfig;
