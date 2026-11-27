import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import confetti from 'canvas-confetti';
import invitationConfig from '../../config/invitation';
import { CornerOrnament, WaxSealSvg } from '../common/Ornaments';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function EnvelopeScene({ onOpenComplete, soundEngine, guestName }) {
  const { envelope, celebrant, invitation, animations } = invitationConfig;
  const reducedMotion = useReducedMotion();

  const [isOpening, setIsOpening] = useState(false);
  const isOpeningRef = useRef(false);

  const containerRef = useRef(null);
  const frameRef = useRef(null);
  const eyebrowRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const envelopeWrapRef = useRef(null);
  const envelopeBodyRef = useRef(null);
  const flapRef = useRef(null);
  const sealRef = useRef(null);
  const cardRef = useRef(null);
  const promptRef = useRef(null);
  const openTlRef = useRef(null);

  // Scene 01: Entrance animation (< 2.5s)
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(
          [
            frameRef.current,
            eyebrowRef.current,
            line1Ref.current,
            line2Ref.current,
            envelopeWrapRef.current,
            promptRef.current,
          ],
          { opacity: 1, y: 0 }
        );
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        frameRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.55 }
      )
        .fromTo(
          eyebrowRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.45 },
          '-=0.3'
        )
        .fromTo(
          [line1Ref.current, line2Ref.current],
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.14 },
          '-=0.2'
        )
        .fromTo(
          envelopeWrapRef.current,
          { opacity: 0, y: 28, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.75 },
          '-=0.35'
        )
        .fromTo(
          promptRef.current,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.45 },
          '-=0.25'
        );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const fireSubtleConfetti = () => {
    if (!animations.enableConfetti || reducedMotion) return;
    try {
      confetti({
        particleCount: 28,
        spread: 58,
        startVelocity: 24,
        gravity: 0.72,
        scalar: 0.8,
        ticks: 180,
        origin: { y: 0.56 },
        colors: ['#B49665', '#721F32', '#C99898', '#E5D5B8'],
        disableForReducedMotion: true,
      });
    } catch {
      // Ignore if canvas-confetti is unavailable
    }
  };

  const finishOpening = () => {
    fireSubtleConfetti();
    onOpenComplete();
  };

  const handleSkip = () => {
    if (openTlRef.current) {
      openTlRef.current.kill();
    }
    soundEngine?.startMusic?.();
    onOpenComplete();
  };

  // Scene 02: Coordinated 3D Envelope Opening Timeline (~3.8s)
  const handleOpenEnvelope = () => {
    if (isOpeningRef.current) return;
    isOpeningRef.current = true;
    setIsOpening(true);

    soundEngine?.playWaxBreak?.();
    soundEngine?.startMusic?.();

    if (reducedMotion) {
      gsap.to(containerRef.current, {
        opacity: 0,
        duration: 0.45,
        ease: 'power2.out',
        onComplete: () => {
          soundEngine?.playReveal?.();
          onOpenComplete();
        },
      });
      return;
    }

    const tl = gsap.timeline({
      onComplete: finishOpening,
    });
    openTlRef.current = tl;

    // 1. Fade out header text & prompt gently
    tl.to([eyebrowRef.current, line1Ref.current, line2Ref.current, promptRef.current], {
      opacity: 0,
      y: -10,
      duration: 0.5,
      ease: 'power2.inOut',
    })
      // 2. Wax seal detaches cleanly
      .to(
        sealRef.current,
        {
          scale: 1.08,
          y: -8,
          opacity: 0,
          duration: 0.48,
          ease: 'power2.out',
        },
        0.08
      )
      // 3. Top flap rotates backward in 3D with proper front/back z-index swap
      .to(
        flapRef.current,
        {
          rotateX: -180,
          duration: 1.05,
          ease: 'power2.inOut',
          onStart: () => {
            soundEngine?.playPaperRustle?.();
          },
          onUpdate: function () {
            if (this.progress() > 0.48 && flapRef.current) {
              flapRef.current.style.zIndex = '5';
            }
          },
        },
        0.35
      )
      // 4. Ivory invitation card slides upward out of the pocket
      .to(
        cardRef.current,
        {
          y: -128,
          duration: 1.05,
          ease: 'power2.out',
          onStart: () => {
            if (cardRef.current) {
              cardRef.current.style.zIndex = '35';
            }
          },
        },
        1.05
      )
      // 5. Envelope body moves downward and fades away
      .to(
        envelopeBodyRef.current,
        {
          y: 120,
          opacity: 0,
          scale: 0.96,
          duration: 0.9,
          ease: 'power2.inOut',
        },
        1.8
      )
      // 6. Card centers & expands toward the full-screen invitation
      .to(
        cardRef.current,
        {
          y: -16,
          scale: 1.18,
          duration: 0.95,
          ease: 'power2.inOut',
          onStart: () => {
            soundEngine?.playReveal?.();
          },
        },
        2.15
      )
      .to(
        containerRef.current,
        {
          opacity: 0,
          duration: 0.55,
          ease: 'power2.inOut',
        },
        3.0
      );
  };

  return (
    <section
      ref={containerRef}
      aria-label="Sealed Birthday Invitation Envelope"
      className="paper-surface safe-area-inset relative min-h-[100dvh] w-full flex flex-col items-center justify-center overflow-hidden px-4 py-8"
    >
      {/* Paper grain overlay */}
      <div className="paper-grain-overlay absolute inset-0 z-0" aria-hidden="true" />

      {/* Thin antique-gold decorative frame */}
      <div
        ref={frameRef}
        className="pointer-events-none absolute inset-3 sm:inset-6 border border-[#B49665]/40 z-10"
        aria-hidden="true"
      >
        <CornerOrnament position="top-left" className="absolute -top-[1px] -left-[1px]" />
        <CornerOrnament position="top-right" className="absolute -top-[1px] -right-[1px]" />
        <CornerOrnament position="bottom-left" className="absolute -bottom-[1px] -left-[1px]" />
        <CornerOrnament position="bottom-right" className="absolute -bottom-[1px] -right-[1px]" />
      </div>

      {/* Main Centered Content */}
      <div className="relative z-20 flex flex-col items-center text-center max-w-xl w-full">
        <p
          ref={eyebrowRef}
          className="font-functional text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#721F32]/85 mb-4 sm:mb-5"
        >
          {guestName ? `FOR ${guestName.toUpperCase()} — ` : ''}
          {envelope.eyebrow}
        </p>

        <h1 className="font-editorial text-[#721F32] leading-[1.06] tracking-[-0.01em] mb-8 sm:mb-11">
          <span
            ref={line1Ref}
            className="block text-[36px] sm:text-[52px] md:text-[60px] font-normal"
          >
            {envelope.headingLine1}
          </span>
          <span
            ref={line2Ref}
            className="block text-[38px] sm:text-[54px] md:text-[62px] italic font-normal mt-0.5"
          >
            {envelope.headingLine2}
          </span>
        </h1>

        {/* Realistic 3D Layered Burgundy Envelope */}
        <div
          ref={envelopeWrapRef}
          className="envelope-stage relative w-[276px] xs:w-[300px] sm:w-[376px] aspect-[1.42/1] mx-auto select-none"
        >
          {/* Natural contact shadow beneath envelope */}
          <div
            className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[88%] h-7 rounded-[100%] bg-[#302720]/22 blur-md pointer-events-none"
            aria-hidden="true"
          />

          {/* Ivory Invitation Card tucked inside */}
          <div
            ref={cardRef}
            className="paper-surface deckle-card absolute left-[5%] right-[5%] top-[8%] bottom-[8%] z-10 rounded-[2px] flex flex-col items-center justify-center px-5 py-4 border border-[#B49665]/35"
            aria-hidden="true"
          >
            <div className="absolute inset-2 border border-[#B49665]/30 pointer-events-none" />
            <span className="font-functional text-[8px] sm:text-[9px] tracking-[0.26em] uppercase text-[#721F32]/75 mb-1">
              {invitation.eyebrow}
            </span>
            <span className="font-editorial italic text-sm sm:text-base text-[#302720]/80">
              {invitation.subtitle}
            </span>
            <span className="font-editorial text-2xl sm:text-4xl text-[#721F32] mt-0.5">
              {celebrant.name}
            </span>
          </div>

          {/* Envelope Body Container (moves down and fades away) */}
          <div ref={envelopeBodyRef} className="absolute inset-0">
            {/* 1. Back Envelope Layer */}
            <div className="absolute inset-0 bg-[#501424] rounded-[3px] shadow-[0_18px_38px_-14px_rgba(48,39,32,0.42)] border border-[#3E0E1A]" />

            {/* 2. Left & Right Folded Paper Panels */}
            <svg
              viewBox="0 0 400 282"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full z-20 pointer-events-none rounded-[3px]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="leftPanelGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6D1D30" />
                  <stop offset="100%" stopColor="#5D1728" />
                </linearGradient>
                <linearGradient id="rightPanelGrad" x1="100%" y1="0%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#6B1C2F" />
                  <stop offset="100%" stopColor="#5A1626" />
                </linearGradient>
                <linearGradient id="bottomPanelGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#721F32" />
                  <stop offset="100%" stopColor="#62192B" />
                </linearGradient>
              </defs>

              {/* Left folded triangle */}
              <polygon
                points="0,0 206,144 0,282"
                fill="url(#leftPanelGrad)"
                stroke="#430F1B"
                strokeWidth="0.8"
              />
              {/* Right folded triangle */}
              <polygon
                points="400,0 194,144 400,282"
                fill="url(#rightPanelGrad)"
                stroke="#430F1B"
                strokeWidth="0.8"
              />
              {/* Bottom folded panel */}
              <polygon
                points="0,282 188,128 212,128 400,282"
                fill="url(#bottomPanelGrad)"
                stroke="#430F1B"
                strokeWidth="0.9"
              />
              {/* Subtle antique-gold inner edge accent on bottom fold */}
              <polyline
                points="8,278 190,132 210,132 392,278"
                fill="none"
                stroke="#B49665"
                strokeOpacity="0.22"
                strokeWidth="0.8"
              />
            </svg>

            {/* 3. Independent 3D Animated Top Flap */}
            <div
              ref={flapRef}
              className="envelope-flap-3d absolute top-0 left-0 right-0 h-[58%] z-40 pointer-events-none"
            >
              {/* Front Face of Flap */}
              <div className="flap-face absolute inset-0">
                <svg
                  viewBox="0 0 400 164"
                  preserveAspectRatio="none"
                  className="w-full h-full drop-shadow-[0_6px_10px_rgba(32,8,14,0.34)]"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="topFlapGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#7C2338" />
                      <stop offset="100%" stopColor="#691B2E" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,0 L400,0 L214,154 Q200,164 186,154 Z"
                    fill="url(#topFlapGrad)"
                    stroke="#4A111F"
                    strokeWidth="1"
                  />
                  <path
                    d="M14,6 L386,6 L210,147 Q200,154 190,147 Z"
                    fill="none"
                    stroke="#B49665"
                    strokeOpacity="0.28"
                    strokeWidth="0.8"
                  />
                </svg>
              </div>

              {/* Back Face of Flap (visible when folded open) */}
              <div className="flap-face-back absolute inset-0">
                <svg
                  viewBox="0 0 400 164"
                  preserveAspectRatio="none"
                  className="w-full h-full"
                  aria-hidden="true"
                >
                  <path
                    d="M0,0 L400,0 L214,154 Q200,164 186,154 Z"
                    fill="#5A1626"
                    stroke="#430F1B"
                    strokeWidth="1"
                  />
                  <path
                    d="M18,8 L382,8 L210,145 Q200,152 190,145 Z"
                    fill="#F5EFE6"
                    fillOpacity="0.12"
                  />
                </svg>
              </div>
            </div>

            {/* 4. Interactive Circular Burgundy Wax Seal */}
            <button
              ref={sealRef}
              type="button"
              onClick={handleOpenEnvelope}
              disabled={isOpening}
              aria-label="Touch the wax seal to open your birthday invitation"
              className={`group absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 z-50 rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B49665] focus-visible:ring-offset-2 focus-visible:ring-offset-[#721F32] transition-transform duration-300 hover:scale-105 active:scale-95 ${
                !isOpening ? 'wax-seal-attention' : ''
              }`}
            >
              <WaxSealSvg
                monogram={celebrant.monogram}
                size={84}
                className="w-[70px] h-[70px] sm:w-[84px] sm:h-[84px]"
              />
            </button>
          </div>
        </div>

        {/* Below-Envelope Caption & Prompt */}
        <div ref={promptRef} className="mt-9 sm:mt-11 flex flex-col items-center">
          <p className="font-handwritten text-[26px] sm:text-[30px] text-[#721F32] leading-none">
            {envelope.sealedLabel}
          </p>
          <button
            type="button"
            onClick={handleOpenEnvelope}
            disabled={isOpening}
            className="mt-3 font-functional text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-[#302720]/75 hover:text-[#721F32] transition-colors cursor-pointer py-1.5 px-3"
          >
            {envelope.openPrompt}
          </button>
        </div>
      </div>

      {/* Skip animation button during Scene 02 */}
      {isOpening && (
        <button
          type="button"
          onClick={handleSkip}
          className="fixed bottom-5 right-5 z-50 font-functional text-[10px] tracking-[0.22em] uppercase text-[#302720]/65 hover:text-[#721F32] border border-[#B49665]/40 bg-[#F5EFE6]/90 px-3 py-1.5 transition-colors cursor-pointer"
        >
          {envelope.skipLabel}
        </button>
      )}
    </section>
  );
}
