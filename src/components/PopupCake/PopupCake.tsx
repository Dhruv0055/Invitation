import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import confetti from 'canvas-confetti';
import invitationConfig from '../../config/invitation';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { SoundEngine } from '../../hooks/useSoundEngine';

interface PopupCakeProps {
  isActive: boolean;
  soundEngine: SoundEngine;
}

export default function PopupCake({ isActive, soundEngine }: PopupCakeProps) {
  const { chapters, animations } = invitationConfig;
  const reducedMotion = useReducedMotion();

  const [candleLit, setCandleLit] = useState(true);
  const [wishMade, setWishMade] = useState(false);

  const cakeWrapRef = useRef<HTMLDivElement>(null);
  const smokeRef = useRef<SVGGElement>(null);

  // Pop-up paper cake assembly animation when Chapter opens
  useEffect(() => {
    if (!isActive || reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      tl.fromTo(
        '.cake-stand-layer',
        { scaleY: 0, opacity: 0, transformOrigin: 'bottom center' },
        { scaleY: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.4)' }
      )
        .fromTo(
          '.cake-tier-1',
          { scaleY: 0, y: 18, opacity: 0, transformOrigin: 'bottom center' },
          { scaleY: 1, y: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.5)' },
          '-=0.15'
        )
        .fromTo(
          '.cake-tier-2',
          { scaleY: 0, y: 16, opacity: 0, transformOrigin: 'bottom center' },
          { scaleY: 1, y: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.5)' },
          '-=0.2'
        )
        .fromTo(
          '.cake-candle-layer',
          { scaleY: 0, opacity: 0, transformOrigin: 'bottom center' },
          { scaleY: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.6)' },
          '-=0.15'
        );
    }, cakeWrapRef);

    return () => ctx.revert();
  }, [isActive, reducedMotion]);

  const handleTapCandle = () => {
    if (!candleLit) {
      // Relight candle
      setCandleLit(true);
      soundEngine.playChime();
      return;
    }

    setCandleLit(false);
    setWishMade(true);
    soundEngine.playCandleOut();

    if (smokeRef.current && !reducedMotion) {
      gsap.fromTo(
        smokeRef.current,
        { opacity: 0.85, y: 0, scale: 0.8 },
        { opacity: 0, y: -26, scale: 1.3, duration: 1.2, ease: 'power1.out' }
      );
    }

    if (animations.enableConfetti && !reducedMotion) {
      soundEngine.playConfetti();
      try {
        confetti({
          particleCount: 36,
          spread: 68,
          startVelocity: 26,
          gravity: 0.72,
          scalar: 0.85,
          origin: { y: 0.58 },
          colors: ['#D99BA6', '#E9C779', '#A9B79A', '#AABED4', '#FFF9EE'],
          disableForReducedMotion: true,
        });
      } catch {
        // Ignore if confetti fails
      }
    }
  };

  return (
    <div ref={cakeWrapRef} className="flex flex-col items-center text-center">
      <button
        type="button"
        onClick={handleTapCandle}
        aria-label={candleLit ? 'Tap candle to make a wish' : 'Tap to relight candle'}
        className="group cursor-pointer focus:outline-none"
      >
        <svg
          width="210"
          height="210"
          viewBox="0 0 220 220"
          fill="none"
          className="w-[180px] h-[180px] sm:w-[215px] sm:h-[215px]"
        >
          {/* Paper Cake Stand */}
          <g className="cake-stand-layer">
            <ellipse cx="110" cy="186" rx="68" ry="10" fill="#E9C779" fillOpacity="0.65" stroke="#795747" strokeWidth="1.2" />
            <rect x="96" y="186" width="28" height="14" rx="2" fill="#FFF9EE" stroke="#795747" strokeWidth="1.1" />
            <ellipse cx="110" cy="202" rx="42" ry="6" fill="#E9C779" fillOpacity="0.7" stroke="#795747" strokeWidth="1.1" />
          </g>

          {/* Bottom Cake Layer (Dusty Pink + Cream Frosting) */}
          <g className="cake-tier-1">
            <rect x="52" y="136" width="116" height="46" rx="8" fill="#D99BA6" stroke="#795747" strokeWidth="1.3" />
            {/* Cream Drip Icing */}
            <path
              d="M52 142C52 136 58 136 64 136H156C162 136 168 136 168 142V150C162 154 156 148 150 151C144 155 138 148 132 152C126 156 120 148 114 151C108 155 102 148 96 151C90 155 84 148 78 151C72 155 66 148 60 151C55 153 52 150 52 146Z"
              fill="#FFF9EE"
              stroke="#795747"
              strokeWidth="1"
            />
            {/* Decorative Ribbon */}
            <rect x="52" y="167" width="116" height="6" fill="#A9B79A" fillOpacity="0.85" />
          </g>

          {/* Top Cake Layer */}
          <g className="cake-tier-2">
            <rect x="70" y="96" width="80" height="40" rx="7" fill="#FFF9EE" stroke="#795747" strokeWidth="1.3" />
            <path
              d="M70 102C70 96 76 96 82 96H138C144 96 150 96 150 102V109C144 113 138 107 132 111C126 114 120 107 114 110C108 114 102 107 96 110C90 114 84 107 78 110C73 112 70 109 70 106Z"
              fill="#D99BA6"
              fillOpacity="0.85"
              stroke="#795747"
              strokeWidth="1"
            />
            {/* Little Paper Strawberries / Flowers */}
            <circle cx="84" cy="95" r="5" fill="#884355" />
            <circle cx="136" cy="95" r="5" fill="#884355" />
            <circle cx="96" cy="124" r="3.5" fill="#E9C779" />
            <circle cx="110" cy="124" r="3.5" fill="#D99BA6" />
            <circle cx="124" cy="124" r="3.5" fill="#E9C779" />
          </g>

          {/* Single Birthday Candle */}
          <g className="cake-candle-layer">
            <rect x="105" y="60" width="10" height="36" rx="3" fill="#E9C779" stroke="#795747" strokeWidth="1.2" />
            <line x1="105" y1="70" x2="115" y2="66" stroke="#FFF9EE" strokeWidth="1.6" />
            <line x1="105" y1="80" x2="115" y2="76" stroke="#FFF9EE" strokeWidth="1.6" />
            <line x1="110" y1="60" x2="110" y2="53" stroke="#795747" strokeWidth="1.4" strokeLinecap="round" />

            {/* Animated Candle Flame */}
            {candleLit && (
              <g className="candle-flame-anim">
                <ellipse cx="110" cy="43" rx="10" ry="13" fill="#E9C779" fillOpacity="0.32" />
                <path
                  d="M110 31C115 39 116 47 110 51C104 47 105 39 110 31Z"
                  fill="#E9C779"
                  stroke="#D99BA6"
                  strokeWidth="1"
                />
                <path
                  d="M110 38C112.5 42 113 46 110 49C107 46 107.5 42 110 38Z"
                  fill="#FFF9EE"
                />
              </g>
            )}

            {/* Smoke Trail when blown out */}
            <g ref={smokeRef} opacity="0">
              <path
                d="M110 50C106 43 114 37 109 28C106 23 111 18 110 14"
                stroke="#AABED4"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </g>
          </g>
        </svg>
      </button>

      <p className="font-handwritten text-[22px] sm:text-[25px] text-[#884355] mt-1">
        {candleLit ? chapters.three.wishPrompt : chapters.three.relitPrompt}
      </p>

      {wishMade && (
        <p className="font-literary italic text-[17px] sm:text-[19px] text-[#795747] mt-2 max-w-xs leading-snug">
          “{chapters.three.wishMessage}”
        </p>
      )}
    </div>
  );
}
