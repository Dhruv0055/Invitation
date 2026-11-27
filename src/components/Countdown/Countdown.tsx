import { useEffect, useState } from 'react';
import invitationConfig from '../../config/invitation';

function computeRemaining(targetIso: string) {
  const target = new Date(targetIso).getTime();
  const diff = target - Date.now();
  if (Number.isNaN(target) || diff <= 0) {
    return { ended: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    ended: false,
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function Countdown() {
  const { event, visibility } = invitationConfig;
  const [time, setTime] = useState(() => computeRemaining(event.dateISO));

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(computeRemaining(event.dateISO));
    }, 1000);
    return () => clearInterval(id);
  }, [event.dateISO]);

  if (!visibility.showCountdown) return null;

  if (time.ended) {
    return (
      <p className="font-handwritten text-[26px] text-[#884355] mt-2">
        {event.countdownEndedMessage}
      </p>
    );
  }

  const units = [
    { label: 'Days', value: String(time.days).padStart(2, '0') },
    { label: 'Hrs', value: String(time.hours).padStart(2, '0') },
    { label: 'Min', value: String(time.minutes).padStart(2, '0') },
    { label: 'Sec', value: String(time.seconds).padStart(2, '0') },
  ];

  return (
    <div
      aria-live="polite"
      className="grid grid-cols-4 max-w-[320px] mx-auto border-y border-[#795747]/20 py-2.5 my-3"
    >
      {units.map((u, idx) => (
        <div
          key={u.label}
          className={`flex flex-col items-center ${
            idx !== 0 ? 'border-l border-[#795747]/15' : ''
          }`}
        >
          <span className="font-storybook text-[22px] sm:text-[26px] leading-none text-[#884355] tabular-nums">
            {u.value}
          </span>
          <span className="font-ui text-[9px] tracking-[0.16em] uppercase text-[#795747]/70 mt-1">
            {u.label}
          </span>
        </div>
      ))}
    </div>
  );
}
