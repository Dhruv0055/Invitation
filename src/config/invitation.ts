export interface PhotoMemory {
  id: string;
  src: string;
  alt: string;
  caption: string;
  monthLabel: string;
  rotation: number;
}

export interface ScheduleItem {
  time: string;
  title: string;
}

export interface StorybookConfig {
  celebrant: {
    name: string;
    age: number;
    birthDate: string;
    familyName: string;
    parentsNames: string;
  };
  cover: {
    eyebrow: string;
    titleSuffix: string;
    subtitle: string;
    openPrompt: string;
  };
  chapters: {
    one: {
      title: string;
      story: string;
      photoSrc: string;
      photoAlt: string;
      birthAnnotation: string;
    };
    two: {
      title: string;
      subtitle: string;
      photos: PhotoMemory[];
      showTwelveMonthTimeline: boolean;
      twelveMonths: { month: string; note: string }[];
    };
    three: {
      leadIn: string;
      headline: string;
      wishPrompt: string;
      relitPrompt: string;
      wishMessage: string;
    };
    four: {
      heading: string;
      subheading: string;
      ageBanner: string;
    };
  };
  event: {
    dateISO: string;
    timezone: string;
    durationHours: number;
    dayOfWeek: string;
    dayNumber: string;
    monthYear: string;
    timeLabel: string;
    venueName: string;
    fullAddress: string;
    googleMapsUrl: string;
    dressCode: string;
    schedule: ScheduleItem[];
    countdownEndedMessage: string;
  };
  rsvp: {
    envelopeLabel: string;
    heading: string;
    attendingLabel: string;
    decliningLabel: string;
    submitLabel: string;
    mode: 'whatsapp' | 'database';
    whatsappNumber: string;
    whatsappNotice: string;
    supabaseTable: string;
  };
  closing: {
    message: string;
    subMessage: string;
    signOff: string;
    replayStoryLabel: string;
    viewInviteLabel: string;
  };
  branding: {
    enabled: boolean;
    text: string;
  };
  audio: {
    enabled: boolean;
    musicSrc: string;
    coverOpenSrc: string;
    pageTurnSrc: string;
    ribbonSrc: string;
    chimeSrc: string;
    candleOutSrc: string;
    confettiSrc: string;
    useSynthesizedFallback: boolean;
  };
  visibility: {
    showChapterOne: boolean;
    showChapterTwo: boolean;
    showChapterThree: boolean;
    showChapterFour: boolean;
    showClosingSequence: boolean;
    showCountdown: boolean;
    showSchedule: boolean;
    showDressCode: boolean;
  };
  animations: {
    enableConfetti: boolean;
    respectReducedMotion: boolean;
  };
  palette: {
    cream: string;
    dustyPink: string;
    softSage: string;
    butterYellow: string;
    powderBlue: string;
    vintageInk: string;
    deepBerry: string;
    warmPaper: string;
  };
  fonts: {
    heading: string;
    serif: string;
    handwritten: string;
    ui: string;
  };
  seo: {
    title: string;
    description: string;
    canonicalUrl: string;
    noindex: boolean;
  };
}

export const invitationConfig: StorybookConfig = {
  celebrant: {
    name: 'Aria',
    age: 1,
    birthDate: 'December 20, 2025',
    familyName: 'The Sharma Family',
    parentsNames: 'Meera & Kabir',
  },

  cover: {
    eyebrow: 'Once upon a little time...',
    titleSuffix: "'s Little Storybook",
    subtitle: 'One wonderful year',
    openPrompt: 'Open to discover the story',
  },

  chapters: {
    one: {
      title: 'Once upon a time...',
      story:
        'On a beautiful little day, a tiny miracle came into our world. With the smallest hands, the sweetest smile and the biggest place in our hearts, she made our story more beautiful than ever before.',
      photoSrc: '/assets/photos/baby-portrait.svg',
      photoAlt: 'Baby Aria portrait',
      birthAnnotation: 'Born Dec 20, 2025 · 6 lbs 11 oz',
    },
    two: {
      title: '365 days of magic',
      subtitle:
        'A whole year of tiny giggles, sleepy cuddles, little discoveries and more love than we ever imagined.',
      photos: [
        {
          id: 'm1',
          src: '/assets/photos/memory-1.svg',
          alt: 'First sunlit morning',
          caption: 'Our smallest little sunshine.',
          monthLabel: 'MONTH 02',
          rotation: -3.2,
        },
        {
          id: 'm2',
          src: '/assets/photos/memory-2.svg',
          alt: 'Tiny hands holding ours',
          caption: 'Tiny hands, endless love.',
          monthLabel: 'MONTH 05',
          rotation: 2.8,
        },
        {
          id: 'm3',
          src: '/assets/photos/memory-3.svg',
          alt: 'First giggles in the garden',
          caption: 'A little more magic every day.',
          monthLabel: 'MONTH 08',
          rotation: -2.4,
        },
        {
          id: 'm4',
          src: '/assets/photos/memory-4.svg',
          alt: 'Sweetest little smile',
          caption: 'The sweetest little smile.',
          monthLabel: 'MONTH 11',
          rotation: 3.1,
        },
      ],
      showTwelveMonthTimeline: true,
      twelveMonths: [
        { month: '01', note: 'First sleepy yawns' },
        { month: '02', note: 'Morning coos' },
        { month: '03', note: 'Found her toes' },
        { month: '04', note: 'First big belly laugh' },
        { month: '05', note: 'Rolling over' },
        { month: '06', note: 'Sitting up tall' },
        { month: '07', note: 'Avocado smudges' },
        { month: '08', note: 'Clapping hands' },
        { month: '09', note: 'Crawling everywhere' },
        { month: '10', note: 'Waving bye-bye' },
        { month: '11', note: 'First wobbly steps' },
        { month: '12', note: 'One wonderful year!' },
      ],
    },
    three: {
      leadIn: 'And just like that...',
      headline: "She's ONE!",
      wishPrompt: 'Make a little wish for me!',
      relitPrompt: 'Tap to relight the candle',
      wishMessage:
        'May her little world always be filled with love, laughter and magic.',
    },
    four: {
      heading: 'Every beautiful story deserves a celebration.',
      subheading: 'Come celebrate our little miracle!',
      ageBanner: 'Is turning ONE',
    },
  },

  event: {
    dateISO: '2026-12-20T16:30:00+05:30',
    timezone: 'Asia/Kolkata',
    durationHours: 3,
    dayOfWeek: 'SUNDAY',
    dayNumber: '20',
    monthYear: 'DECEMBER 2026',
    timeLabel: '4:30 PM – 7:30 PM',
    venueName: 'The Garden Pavilion at Willow House',
    fullAddress: '18 Blossom Lane, Bandra West, Mumbai 400050',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Bandra+West+Mumbai+400050',
    dressCode: 'Soft pastels & storybook charm',
    schedule: [
      { time: '4:30 PM', title: 'Warm Welcomes & Tea' },
      { time: '5:30 PM', title: 'Storytime & Cake Cutting' },
      { time: '6:30 PM', title: 'Bubbles, Music & Treats' },
    ],
    countdownEndedMessage: 'The celebration is here!',
  },

  rsvp: {
    envelopeLabel: 'A little reply',
    heading: 'Will you be part of her story?',
    attendingLabel: 'We would love to come!',
    decliningLabel: 'Sending love from afar.',
    submitLabel: 'Send our little reply',
    mode: 'whatsapp',
    whatsappNumber: '919876543210',
    whatsappNotice:
      'Your little reply is ready. Please tap Send inside WhatsApp to deliver it to us.',
    supabaseTable: 'storybook_rsvps',
  },

  closing: {
    message: 'And so, her beautiful adventure continues...',
    subMessage: 'Thank you for being part of our story.',
    signOff: 'With love,',
    replayStoryLabel: 'Read our story again',
    viewInviteLabel: 'View invitation details',
  },

  branding: {
    enabled: true,
    text: 'Handcrafted digital experiences by DIGITORA',
  },

  audio: {
    enabled: true,
    musicSrc: '/assets/audio/music-box.mp3',
    coverOpenSrc: '/assets/audio/cover-open.mp3',
    pageTurnSrc: '/assets/audio/page-turn.mp3',
    ribbonSrc: '/assets/audio/ribbon.mp3',
    chimeSrc: '/assets/audio/chime.mp3',
    candleOutSrc: '/assets/audio/candle-out.mp3',
    confettiSrc: '/assets/audio/confetti.mp3',
    useSynthesizedFallback: true,
  },

  visibility: {
    showChapterOne: true,
    showChapterTwo: true,
    showChapterThree: true,
    showChapterFour: true,
    showClosingSequence: true,
    showCountdown: true,
    showSchedule: true,
    showDressCode: true,
  },

  animations: {
    enableConfetti: true,
    respectReducedMotion: true,
  },

  palette: {
    cream: '#F8EFDC',
    dustyPink: '#D99BA6',
    softSage: '#A9B79A',
    butterYellow: '#E9C779',
    powderBlue: '#AABED4',
    vintageInk: '#795747',
    deepBerry: '#884355',
    warmPaper: '#FFF9EE',
  },

  fonts: {
    heading: "'Fraunces', Georgia, serif",
    serif: "'Cormorant Garamond', Georgia, serif",
    handwritten: "'Caveat', cursive",
    ui: "'Nunito', sans-serif",
  },

  seo: {
    title: "The Little Storybook — Aria's First Birthday",
    description:
      "Open Aria's Little Storybook to celebrate one wonderful year — Sunday, December 20, 2026.",
    canonicalUrl: 'https://the-little-storybook.vercel.app',
    noindex: true,
  },
};

export default invitationConfig;
