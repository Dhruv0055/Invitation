import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { X } from 'lucide-react';
import invitationConfig from '../../config/invitation';
import { FloralCornerOrnament } from '../Illustrations/StorybookIllustrations';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface RSVPLetterProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RSVPLetter({ isOpen, onClose }: RSVPLetterProps) {
  const { rsvp, celebrant } = invitationConfig;
  const reducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const [guestName, setGuestName] = useState('');
  const [attendance, setAttendance] = useState<'attending' | 'declining'>('attending');
  const [guestCount, setGuestCount] = useState('2');
  const [wish, setWish] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'idle' | 'notice' | 'saved' | 'error'; text: string }>({
    type: 'idle',
    text: '',
  });

  useEffect(() => {
    if (!isOpen || reducedMotion || !cardRef.current) return;
    gsap.fromTo(
      cardRef.current,
      { y: 36, opacity: 0, scale: 0.96 },
      { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'power3.out' }
    );
  }, [isOpen, reducedMotion]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = guestName.trim();
    if (!trimmed) {
      setStatus({ type: 'error', text: 'Please write your name so we know who is replying.' });
      return;
    }

    const isAttending = attendance === 'attending';

    if (rsvp.mode === 'database') {
      const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
      const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

      if (!url || !key) {
        setStatus({
          type: 'error',
          text: 'Database RSVP is not configured. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.',
        });
        return;
      }

      setSubmitting(true);
      setStatus({ type: 'idle', text: '' });

      try {
        const res = await fetch(`${url.replace(/\/$/, '')}/rest/v1/${rsvp.supabaseTable}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: key,
            Authorization: `Bearer ${key}`,
            Prefer: 'return=minimal',
          },
          body: JSON.stringify({
            guest_name: trimmed,
            attending: isAttending,
            guest_count: isAttending ? Number(guestCount) : 0,
            birthday_wish: wish.trim() || null,
          }),
        });

        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setStatus({ type: 'saved', text: 'Thank you! Your little reply has been saved.' });
      } catch {
        setStatus({
          type: 'error',
          text: 'Could not save your reply right now. Please try again shortly.',
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Default: WhatsApp RSVP
    const responseLine = isAttending ? rsvp.attendingLabel : rsvp.decliningLabel;
    const lines = [
      `Hello! This is ${trimmed} replying to ${celebrant.name}'s First Birthday Storybook.`,
      `Reply: ${responseLine}`,
    ];
    if (isAttending) {
      lines.push(`Guests attending: ${guestCount}`);
    }
    if (wish.trim()) {
      lines.push(`Birthday wish: "${wish.trim()}"`);
    }

    const encoded = encodeURIComponent(lines.join('\n'));
    const cleanPhone = rsvp.whatsappNumber.replace(/\D/g, '');
    window.open(`https://wa.me/${cleanPhone}?text=${encoded}`, '_blank', 'noopener,noreferrer');

    setStatus({ type: 'notice', text: rsvp.whatsappNotice });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Birthday Reply Letter"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#795747]/50 backdrop-blur-[2px] flex items-center justify-center p-4"
    >
      <div
        ref={cardRef}
        onClick={(e) => e.stopPropagation()}
        className="book-page-paper relative w-full max-w-md p-6 sm:p-9 border-2 border-[#D99BA6]/60 shadow-2xl"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 border border-[#E9C779]/55"
        >
          <FloralCornerOrnament position="top-left" color="#D99BA6" className="absolute -top-1 -left-1" />
          <FloralCornerOrnament position="bottom-right" color="#D99BA6" className="absolute -bottom-1 -right-1" />
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close RSVP letter"
          className="absolute top-3 right-3 z-20 p-1.5 text-[#795747] hover:text-[#884355] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative z-10 text-center">
          <p className="font-handwritten text-[22px] text-[#884355]">
            {rsvp.envelopeLabel}
          </p>
          <h2 className="font-storybook text-[25px] sm:text-[28px] text-[#795747] leading-snug">
            {rsvp.heading}
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="relative z-10 mt-6 space-y-5 text-left">
          <div>
            <label
              htmlFor="sb-rsvp-name"
              className="block font-ui text-[10px] tracking-[0.2em] uppercase text-[#795747]/75 mb-1"
            >
              Guest Name
            </label>
            <input
              id="sb-rsvp-name"
              type="text"
              required
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Write your name..."
              className="w-full bg-transparent border-b border-[#795747]/35 focus:border-[#884355] outline-none py-2 font-handwritten text-[22px] text-[#795747] placeholder:text-[#795747]/40"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <label
              className={`flex items-center gap-2.5 px-3 py-2.5 border cursor-pointer transition-colors ${
                attendance === 'attending'
                  ? 'border-[#884355] bg-[#D99BA6]/15'
                  : 'border-[#795747]/25'
              }`}
            >
              <input
                type="radio"
                name="sb-attendance"
                checked={attendance === 'attending'}
                onChange={() => setAttendance('attending')}
                className="accent-[#884355]"
              />
              <span className="font-literary text-[16px] text-[#795747]">
                {rsvp.attendingLabel}
              </span>
            </label>

            <label
              className={`flex items-center gap-2.5 px-3 py-2.5 border cursor-pointer transition-colors ${
                attendance === 'declining'
                  ? 'border-[#884355] bg-[#D99BA6]/15'
                  : 'border-[#795747]/25'
              }`}
            >
              <input
                type="radio"
                name="sb-attendance"
                checked={attendance === 'declining'}
                onChange={() => setAttendance('declining')}
                className="accent-[#884355]"
              />
              <span className="font-literary text-[16px] text-[#795747]">
                {rsvp.decliningLabel}
              </span>
            </label>
          </div>

          {attendance === 'attending' && (
            <div>
              <label
                htmlFor="sb-rsvp-count"
                className="block font-ui text-[10px] tracking-[0.2em] uppercase text-[#795747]/75 mb-1"
              >
                Number of Guests
              </label>
              <select
                id="sb-rsvp-count"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                className="w-full bg-transparent border-b border-[#795747]/35 focus:border-[#884355] outline-none py-2 font-ui text-[14px] text-[#795747]"
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5 Guests</option>
              </select>
            </div>
          )}

          <div>
            <label
              htmlFor="sb-rsvp-wish"
              className="block font-ui text-[10px] tracking-[0.2em] uppercase text-[#795747]/75 mb-1"
            >
              A Birthday Wish for {celebrant.name} (Optional)
            </label>
            <textarea
              id="sb-rsvp-wish"
              rows={2}
              value={wish}
              onChange={(e) => setWish(e.target.value)}
              placeholder="Write a sweet wish..."
              className="w-full bg-transparent border-b border-[#795747]/35 focus:border-[#884355] outline-none py-1.5 font-handwritten text-[20px] text-[#795747] placeholder:text-[#795747]/40 resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 bg-[#884355] hover:bg-[#795747] text-[#FFF9EE] font-ui text-[12px] tracking-[0.18em] uppercase transition-colors cursor-pointer disabled:opacity-60"
          >
            {submitting ? 'Sending...' : rsvp.submitLabel}
          </button>

          {status.type !== 'idle' && (
            <p
              role="status"
              className={`text-center font-literary text-[16px] leading-snug ${
                status.type === 'error' ? 'text-[#884355]' : 'text-[#795747]'
              }`}
            >
              {status.text}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
