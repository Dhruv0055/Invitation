import React, { useEffect, useState } from 'react';
import invitationConfig from '../../config/invitation';
import { EditorialDivider } from '../common/Ornaments';

function calculateTimeRemaining(targetIso) {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();
  const diff = targetMs - nowMs;

  if (Number.isNaN(targetMs) || diff <= 0) {
    return { ended: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { ended: false, days, hours, minutes, seconds };
}

function padTwo(value) {
  return String(value).padStart(2, '0');
}

export default function Countdown() {
  const { event, sections } = invitationConfig;
  const [remaining, setRemaining] = useState(() =>
    calculateTimeRemaining(event.dateISO)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setRemaining(calculateTimeRemaining(event.dateISO));
    }, 1000);

    return () => clearInterval(timer);
  }, [event.dateISO]);

  const units = [
    { label: 'DAYS', value: padTwo(remaining.days) },
    { label: 'HOURS', value: padTwo(remaining.hours) },
    { label: 'MINUTES', value: padTwo(remaining.minutes) },
    { label: 'SECONDS', value: padTwo(remaining.seconds) },
  ];

  return (
    <section
      aria-label="Save the Date"
      className="relative w-full max-w-[780px] mx-auto px-5 sm:px-8 py-20 sm:py-28 text-center"
    >
      <p className="font-functional text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#B49665] mb-3">
        THE DATE
      </p>

      <h2 className="font-editorial text-[36px] sm:text-[52px] text-[#721F32] font-normal leading-tight">
        {event.countdownHeading}
      </h2>

      {/* Editorial Date Lockup */}
      <div className="mt-10 sm:mt-12 flex flex-col items-center">
        <span className="font-functional text-[11px] sm:text-[12px] tracking-[0.32em] uppercase text-[#302720]/80">
          {event.dayOfWeek}
        </span>

        <span className="font-editorial text-[72px] sm:text-[104px] leading-[0.92] text-[#721F32] font-normal my-2">
          {event.dayNumber}
        </span>

        <span className="font-functional text-[12px] sm:text-[13px] tracking-[0.3em] uppercase text-[#302720]/85">
          {event.monthYear}
        </span>

        <span className="font-functional text-[11px] tracking-[0.24em] uppercase text-[#721F32]/85 mt-3">
          {event.timeLabel}
        </span>
      </div>

      <EditorialDivider className="my-10 sm:my-12" />

      {/* Live Countdown — Large Serif Numbers Separated by Fine Vertical Lines */}
      {sections.showCountdown && (
        <div aria-live="polite">
          {remaining.ended ? (
            <p className="font-editorial italic text-[24px] sm:text-[30px] text-[#721F32]">
              {event.countdownEndedMessage}
            </p>
          ) : (
            <div className="grid grid-cols-4 max-w-[540px] mx-auto items-center">
              {units.map((unit, idx) => (
                <div
                  key={unit.label}
                  className={`flex flex-col items-center py-2 ${
                    idx !== 0 ? 'border-l border-[#B49665]/40' : ''
                  }`}
                >
                  <span className="font-editorial text-[34px] sm:text-[52px] leading-none text-[#721F32] tabular-nums">
                    {unit.value}
                  </span>
                  <span className="font-functional text-[9px] sm:text-[10px] tracking-[0.22em] uppercase text-[#302720]/65 mt-2.5">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
