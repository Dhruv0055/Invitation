import React from 'react';
import { CalendarPlus, MapPin } from 'lucide-react';
import invitationConfig from '../../config/invitation';
import { EditorialDivider } from '../common/Ornaments';
import { downloadCalendarEvent } from '../../utils/calendar';

export default function EventDetails() {
  const { event, sections } = invitationConfig;

  return (
    <section
      aria-label="Celebration Venue and Details"
      className="relative w-full max-w-[760px] mx-auto px-5 sm:px-8 py-20 sm:py-28 text-center"
    >
      <p className="font-functional text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#B49665] mb-3">
        THE CELEBRATION
      </p>

      <h2 className="font-editorial text-[36px] sm:text-[50px] text-[#721F32] font-normal leading-tight">
        {event.celebrationHeading}
      </h2>

      {/* Venue & Address */}
      <div className="mt-10 sm:mt-12 space-y-2.5 max-w-md mx-auto">
        <h3 className="font-editorial text-[26px] sm:text-[32px] text-[#302720] font-normal leading-snug">
          {event.venueName}
        </h3>
        <p className="font-functional text-[14px] sm:text-[15px] text-[#302720]/75 leading-relaxed">
          {event.venueAddress}
        </p>
      </div>

      {/* Date, Time & Optional Dress Code */}
      <div className="mt-8 pt-8 border-t border-[#B49665]/30 max-w-md mx-auto space-y-5">
        <div>
          <p className="font-functional text-[10px] tracking-[0.26em] uppercase text-[#B49665] mb-1">
            DATE &amp; TIME
          </p>
          <p className="font-editorial text-[20px] sm:text-[22px] text-[#302720]">
            {event.dayOfWeek}, {event.dayNumber} {event.monthYear}
          </p>
          <p className="font-functional text-[12px] tracking-[0.2em] uppercase text-[#721F32]/85 mt-1">
            {event.timeLabel}
          </p>
        </div>

        {sections.showDressCode && event.dressCode && (
          <div>
            <p className="font-functional text-[10px] tracking-[0.26em] uppercase text-[#B49665] mb-1">
              DRESS CODE
            </p>
            <p className="font-editorial italic text-[21px] sm:text-[23px] text-[#302720]/90">
              {event.dressCode}
            </p>
          </div>
        )}
      </div>

      {/* Optional Evening Schedule */}
      {sections.showSchedule && event.schedule?.length > 0 && (
        <div className="mt-10 max-w-sm mx-auto">
          <EditorialDivider className="mb-8" />
          <p className="font-functional text-[10px] tracking-[0.26em] uppercase text-[#B49665] mb-5">
            ORDER OF THE EVENING
          </p>
          <ul className="space-y-3.5 text-left border-l border-[#B49665]/40 pl-5 ml-4 sm:ml-8">
            {event.schedule.map((item, idx) => (
              <li key={idx} className="flex items-baseline justify-between gap-4">
                <span className="font-functional text-[11px] tracking-[0.18em] uppercase text-[#721F32] shrink-0">
                  {item.time}
                </span>
                <span className="font-editorial text-[18px] sm:text-[19px] text-[#302720]/85 text-right">
                  {item.title}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Functional Understated Rectangular Actions */}
      <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href={event.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-w-[200px] px-7 py-3.5 border border-[#721F32] text-[#721F32] hover:bg-[#721F32] hover:text-[#F5EFE6] transition-colors duration-300 font-functional text-[11px] tracking-[0.24em] uppercase"
        >
          <MapPin className="w-3.5 h-3.5" strokeWidth={1.6} />
          <span>Get Directions</span>
        </a>

        <button
          type="button"
          onClick={downloadCalendarEvent}
          className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-w-[200px] px-7 py-3.5 border border-[#B49665] text-[#302720] hover:border-[#721F32] hover:text-[#721F32] transition-colors duration-300 font-functional text-[11px] tracking-[0.24em] uppercase cursor-pointer"
        >
          <CalendarPlus className="w-3.5 h-3.5" strokeWidth={1.6} />
          <span>Add to Calendar</span>
        </button>
      </div>
    </section>
  );
}
