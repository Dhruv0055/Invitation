import { useState } from 'react';
import { CalendarPlus, Mail, MapPin, Share2 } from 'lucide-react';
import invitationConfig from '../../config/invitation';
import Countdown from '../Countdown/Countdown';
import {
  FloralCornerOrnament,
  InteractiveButterfly,
  TeddyBearIllustration,
} from '../Illustrations/StorybookIllustrations';
import { downloadStorybookCalendar } from '../../utils/calendar';
import type { SoundEngine } from '../../hooks/useSoundEngine';

interface ChapterFourProps {
  soundEngine: SoundEngine;
  onOpenRsvp: () => void;
}

export function ChapterFourLeft({ soundEngine }: { soundEngine: SoundEngine }) {
  const { celebrant, chapters, event, visibility } = invitationConfig;

  return (
    <div className="relative h-full flex flex-col items-center justify-between text-center py-2">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 border border-[#D99BA6]/35"
      >
        <FloralCornerOrnament position="top-left" color="#D99BA6" className="absolute -top-1 -left-1" />
        <FloralCornerOrnament position="top-right" color="#D99BA6" className="absolute -top-1 -right-1" />
      </div>

      <div className="relative z-10 px-2 pt-2">
        <p className="font-handwritten text-[22px] sm:text-[24px] text-[#884355]">
          {chapters.four.subheading}
        </p>
        <h2 className="font-storybook text-[23px] sm:text-[27px] text-[#795747] leading-snug mt-1">
          {chapters.four.heading}
        </h2>
      </div>

      <div className="relative z-10 flex flex-col items-center my-1">
        <div className="flex items-center gap-2">
          <TeddyBearIllustration
            variant="balloon"
            size={96}
            onInteract={soundEngine.playChime}
          />
          <div className="text-left">
            <p className="font-literary italic text-[38px] sm:text-[46px] leading-none text-[#884355]">
              {celebrant.name}
            </p>
            <p className="font-ui text-[11px] tracking-[0.22em] uppercase text-[#D99BA6] font-semibold mt-1">
              {chapters.four.ageBanner}
            </p>
          </div>
        </div>
      </div>

      {/* Oversized Editorial Date + Live Countdown */}
      <div className="relative z-10 w-full">
        <p className="font-ui text-[10px] tracking-[0.26em] uppercase text-[#795747]/75">
          {event.dayOfWeek}
        </p>
        <p className="font-storybook text-[54px] sm:text-[64px] leading-[0.9] text-[#884355] my-1">
          {event.dayNumber}
        </p>
        <p className="font-ui text-[11px] tracking-[0.24em] uppercase text-[#795747]/85">
          {event.monthYear} · {event.timeLabel}
        </p>

        {visibility.showCountdown && <Countdown />}
      </div>
    </div>
  );
}

export function ChapterFourRight({ soundEngine, onOpenRsvp }: ChapterFourProps) {
  const { event, rsvp, visibility, seo, celebrant } = invitationConfig;
  const [shareNote, setShareNote] = useState('');

  const handleShare = async () => {
    soundEngine.playChime();
    try {
      if (navigator.share) {
        await navigator.share({
          title: seo.title,
          text: `Come celebrate ${celebrant.name}'s first birthday!`,
          url: window.location.href,
        });
        return;
      }
      await navigator.clipboard.writeText(window.location.href);
      setShareNote('Link copied!');
      setTimeout(() => setShareNote(''), 2500);
    } catch {
      // Cancelled
    }
  };

  return (
    <div className="relative h-full flex flex-col items-center justify-between text-center py-2">
      <div className="w-full flex justify-end px-2">
        <InteractiveButterfly size={30} color="#D99BA6" onInteract={soundEngine.playChime} />
      </div>

      {/* Venue & Schedule Details */}
      <div className="space-y-3 px-2">
        <div>
          <p className="font-ui text-[10px] tracking-[0.22em] uppercase text-[#A9B79A] font-semibold">
            WHERE WE CELEBRATE
          </p>
          <h3 className="font-storybook text-[22px] sm:text-[26px] text-[#884355] leading-snug mt-1">
            {event.venueName}
          </h3>
          <p className="font-ui text-[12px] sm:text-[13px] text-[#795747]/80 mt-1">
            {event.fullAddress}
          </p>
        </div>

        {visibility.showDressCode && event.dressCode && (
          <p className="font-handwritten text-[21px] text-[#795747]">
            Dress code: {event.dressCode}
          </p>
        )}

        {visibility.showSchedule && event.schedule.length > 0 && (
          <div className="bg-[#F8EFDC]/60 border border-dashed border-[#795747]/20 px-4 py-2.5 text-left max-w-xs mx-auto">
            {event.schedule.map((item, idx) => (
              <div key={idx} className="flex justify-between gap-3 py-0.5 text-[12px]">
                <span className="font-ui font-semibold text-[#884355] shrink-0">
                  {item.time}
                </span>
                <span className="font-literary text-[15px] text-[#795747] text-right">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Functional Action Links */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 my-2">
        <a
          href={event.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#795747]/45 text-[#795747] hover:border-[#884355] hover:text-[#884355] font-ui text-[11px] tracking-[0.14em] uppercase transition-colors"
        >
          <MapPin className="w-3.5 h-3.5" />
          <span>Directions</span>
        </a>

        <button
          type="button"
          onClick={() => {
            soundEngine.playChime();
            downloadStorybookCalendar();
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#795747]/45 text-[#795747] hover:border-[#884355] hover:text-[#884355] font-ui text-[11px] tracking-[0.14em] uppercase transition-colors cursor-pointer"
        >
          <CalendarPlus className="w-3.5 h-3.5" />
          <span>Calendar</span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#795747]/45 text-[#795747] hover:border-[#884355] hover:text-[#884355] font-ui text-[11px] tracking-[0.14em] uppercase transition-colors cursor-pointer"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>{shareNote || 'Share'}</span>
        </button>
      </div>

      {/* Miniature Tucked Envelope for RSVP ("A little reply") */}
      <button
        type="button"
        onClick={() => {
          soundEngine.playRibbon();
          onOpenRsvp();
        }}
        className="group relative bg-[#D99BA6]/25 hover:bg-[#D99BA6]/38 border border-[#884355]/45 px-6 py-3 transition-all cursor-pointer flex items-center gap-3 shadow-xs"
      >
        <Mail className="w-4 h-4 text-[#884355] group-hover:scale-110 transition-transform" />
        <div className="text-left">
          <span className="block font-handwritten text-[22px] text-[#884355] leading-none">
            {rsvp.envelopeLabel}
          </span>
          <span className="block font-ui text-[9px] tracking-[0.18em] uppercase text-[#795747]/80 mt-0.5">
            Tap to open RSVP card
          </span>
        </div>
      </button>
    </div>
  );
}
