import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import invitationConfig from '../../config/invitation';
import { CornerOrnament, EditorialDivider } from '../common/Ornaments';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function InvitationReveal({ guestName }) {
  const { celebrant, invitation } = invitationConfig;
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const nameRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (reducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        cardRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.85 }
      )
        .fromTo(
          '.reveal-stagger',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.12 },
          '-=0.45'
        )
        .fromTo(
          nameRef.current,
          { opacity: 0, y: 20, letterSpacing: '0.06em' },
          { opacity: 1, y: 0, letterSpacing: '0.01em', duration: 0.95 },
          '-=0.5'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Birthday Invitation"
      className="relative min-h-[100dvh] w-full flex items-center justify-center px-4 sm:px-8 py-12 sm:py-16"
    >
      {/* Printed Stationery Card with Double-Line Antique Gold Borders */}
      <div
        ref={cardRef}
        className="paper-surface deckle-card relative w-full max-w-[680px] px-6 sm:px-14 py-14 sm:py-20 text-center border border-[#B49665]/55"
      >
        {/* Inner fine hairline border */}
        <div
          className="pointer-events-none absolute inset-2.5 sm:inset-3.5 border border-[#B49665]/35"
          aria-hidden="true"
        >
          <CornerOrnament position="top-left" className="absolute -top-[1px] -left-[1px]" />
          <CornerOrnament position="top-right" className="absolute -top-[1px] -right-[1px]" />
          <CornerOrnament position="bottom-left" className="absolute -bottom-[1px] -left-[1px]" />
          <CornerOrnament position="bottom-right" className="absolute -bottom-[1px] -right-[1px]" />
        </div>

        <div className="relative z-10 flex flex-col items-center">
          {guestName && (
            <p className="reveal-stagger font-handwritten text-[24px] sm:text-[28px] text-[#721F32]/90 mb-3">
              Dearest {guestName},
            </p>
          )}

          <p className="reveal-stagger font-functional text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#302720]/75 mb-5">
            {invitation.eyebrow}
          </p>

          <p className="reveal-stagger font-editorial italic text-[20px] sm:text-[24px] text-[#302720]/85">
            {invitation.subtitle}
          </p>

          <h1
            ref={nameRef}
            className="font-editorial text-[52px] sm:text-[74px] md:text-[80px] leading-[1.02] font-normal text-[#721F32] my-3 sm:my-4"
          >
            {celebrant.name}
          </h1>

          <p className="reveal-stagger font-functional text-[11px] sm:text-[12px] tracking-[0.3em] uppercase text-[#B49665] font-medium">
            {celebrant.ageWords}
          </p>

          <EditorialDivider className="reveal-stagger my-7 sm:my-9" />

          <p className="reveal-stagger font-editorial italic text-[21px] sm:text-[25px] text-[#721F32]/90 leading-[1.4] max-w-md">
            {invitation.tagline}
          </p>

          <p className="reveal-stagger font-editorial text-[16px] sm:text-[18px] text-[#302720]/80 leading-[1.7] max-w-md mt-4">
            {invitation.message}
          </p>

          {/* Delicate Scroll Indicator */}
          <div className="reveal-stagger mt-12 sm:mt-14 flex flex-col items-center gap-3">
            <span className="font-functional text-[10px] tracking-[0.25em] uppercase text-[#302720]/60">
              {invitation.scrollCue}
            </span>
            <div className="w-[1px] h-9 bg-[#B49665]/30 overflow-hidden" aria-hidden="true">
              <div className="scroll-cue-line w-full h-full bg-[#721F32]/70" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
